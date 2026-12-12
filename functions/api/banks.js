export async function onRequest(context) {
  const { request } = context;
  const method = request.method;

  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) return new Response(JSON.stringify({ ok: false, error: '请先登录' }), { status: 401 });
  
  const token = match[1];
  const email = await QUIZ_KV.get(`session:${token}`);
  if (!email) return new Response(JSON.stringify({ ok: false, error: '登录已过期' }), { status: 401 });

  const userBankKey = `banks:${email}`;

  try {
    if (method === 'GET') {
      const data = await QUIZ_KV.get(userBankKey);
      let banks = [];
      if (data) {
        try {
          banks = JSON.parse(data);
          if (!Array.isArray(banks)) banks = [];
        } catch(e) { banks = []; }
      }
      return new Response(JSON.stringify({ ok: true, banks }), {
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (method === 'POST') {
      const reqBody = await request.json();
      
      if (Array.isArray(reqBody)) {
        await QUIZ_KV.put(userBankKey, JSON.stringify(reqBody));
        return new Response(JSON.stringify({ ok: true, message: '云端数据已覆盖更新' }), {
          headers: { 'Content-Type': 'application/json' }
        });
      } else {
        const newBank = reqBody;
        const data = await QUIZ_KV.get(userBankKey);
        let banks = [];
        if (data) {
          try {
            banks = JSON.parse(data);
            if (!Array.isArray(banks)) banks = [];
          } catch(e) {}
        }
        banks.unshift(newBank);
        await QUIZ_KV.put(userBankKey, JSON.stringify(banks));
        return new Response(JSON.stringify({ ok: true, message: '导入成功' }), {
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }

    if (method === 'DELETE') {
      const url = new URL(request.url);
      const bankId = url.searchParams.get('id');
      if (!bankId) throw new Error('缺少题库 ID');

      const data = await QUIZ_KV.get(userBankKey);
      let banks = [];
      if (data) {
        try {
          banks = JSON.parse(data);
          if (!Array.isArray(banks)) banks = [];
        } catch(e) {}
      }
      
      banks = banks.filter(b => b.id !== bankId);
      
      await QUIZ_KV.put(userBankKey, JSON.stringify(banks));
      return new Response(JSON.stringify({ ok: true, message: '删除成功' }), {
        headers: { 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify({ ok: false, error: '不支持的请求方法' }), { status: 405 });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

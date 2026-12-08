export async function onRequest(context) {
  const { request } = context;
  const method = request.method;

  // 1. 鉴权：从 Cookie 中获取当前用户
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) {
    return new Response(JSON.stringify({ ok: false, error: '请先登录' }), { status: 401 });
  }
  
  const token = match[1];
  const email = await QUIZ_KV.get(`session:${token}`);
  if (!email) {
    return new Response(JSON.stringify({ ok: false, error: '登录已过期' }), { status: 401 });
  }

  // 用户的题库存在一个特定的 Key 里
  const userBankKey = `banks:${email}`;

  try {
    // 获取题库列表
    if (method === 'GET') {
      const data = await QUIZ_KV.get(userBankKey);
      const banks = data ? JSON.parse(data) : [];
      return new Response(JSON.stringify({ ok: true, banks }), {
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // 新增题库
    if (method === 'POST') {
      const newBank = await request.json();
      const data = await QUIZ_KV.get(userBankKey);
      const banks = data ? JSON.parse(data) : [];
      
      // 添加到数组开头
      banks.unshift(newBank);
      
      await QUIZ_KV.put(userBankKey, JSON.stringify(banks));
      return new Response(JSON.stringify({ ok: true, message: '导入成功' }), {
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // 删除题库
    if (method === 'DELETE') {
      const url = new URL(request.url);
      const bankId = url.searchParams.get('id');
      if (!bankId) throw new Error('缺少题库 ID');

      const data = await QUIZ_KV.get(userBankKey);
      let banks = data ? JSON.parse(data) : [];
      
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

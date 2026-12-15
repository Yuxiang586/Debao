export async function onRequest(context) {
  const { request } = context;
  const method = request.method;

  if (method === 'GET') {
    const text = await QUIZ_KV.get('site:notice') || '';
    return new Response(JSON.stringify({ ok: true, text }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  if (method === 'POST') {
    const cookieHeader = request.headers.get('Cookie') || '';
    const match = cookieHeader.match(/auth_token=([^;]+)/);
    if (!match) {
      return new Response(JSON.stringify({ ok: false, error: '请先登录' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const email = await QUIZ_KV.get(`session:${match[1]}`);
    if (email !== 'caidebao2021@outlook.com') {
      return new Response(JSON.stringify({ ok: false, error: '无权限' }), {
        status: 403,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const { text } = await request.json();
    await QUIZ_KV.put('site:notice', text || '');
    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  return new Response(JSON.stringify({ ok: false, error: '不支持的请求方法' }), {
    status: 405,
    headers: { 'Content-Type': 'application/json' }
  });
}

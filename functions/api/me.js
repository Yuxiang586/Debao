export async function onRequestGet(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) return new Response(JSON.stringify({ ok: false }), { status: 401 });

  const token = match[1];
  const email = await QUIZ_KV.get(`session:${token}`);
  if (!email) return new Response(JSON.stringify({ ok: false }), { status: 401 });

  const userStr = await QUIZ_KV.get(`user:${email}`);
  if (!userStr) {
    // 用户已被注销，清理失效的 session
    try { await QUIZ_KV.delete(`session:${token}`); } catch(e){}
    return new Response(JSON.stringify({ ok: false }), { status: 401 });
  }

  const userData = JSON.parse(userStr);
  return new Response(JSON.stringify({ ok: true, email, username: userData.username || '未命名' }), {
    headers: { 'Content-Type': 'application/json' }
  });
}

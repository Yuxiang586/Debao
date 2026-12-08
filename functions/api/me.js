export async function onRequestGet(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) return new Response(JSON.stringify({ ok: false }), { status: 401 });

  const email = await QUIZ_KV.get(`session:${match[1]}`);
  if (!email) return new Response(JSON.stringify({ ok: false }), { status: 401 });

  const userStr = await QUIZ_KV.get(`user:${email}`);
  const userData = userStr ? JSON.parse(userStr) : {};

  return new Response(JSON.stringify({ ok: true, email, username: userData.username || '未命名' }), {
    headers: { 'Content-Type': 'application/json' }
  });
}

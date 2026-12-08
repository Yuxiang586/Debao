export async function onRequestGet(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) return new Response(JSON.stringify({ ok: false, error: '未检测到登录凭证' }), { status: 401 });
  
  const email = await QUIZ_KV.get(`session:${match[1]}`);
  const ADMIN_EMAIL = 'caidebao2021@outlook.com'; 
  
  if (!email) return new Response(JSON.stringify({ ok: false, error: '登录已过期' }), { status: 401 });
  if (email !== ADMIN_EMAIL) return new Response(JSON.stringify({ ok: false, error: `当前登录：${email}，无管理员权限` }), { status: 403 });

  try {
    let listStr = await QUIZ_KV.get('admin:userlist');
    let users = listStr ? JSON.parse(listStr) : [];
    if (users.length === 0) {
      users.push({ email: ADMIN_EMAIL, username: '超级管理员', createdAt: Date.now() });
      await QUIZ_KV.put('admin:userlist', JSON.stringify(users));
    }
    users.sort((a, b) => b.createdAt - a.createdAt);
    return new Response(JSON.stringify({ ok: true, users }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

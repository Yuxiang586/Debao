export async function onRequestGet(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) return new Response(JSON.stringify({ ok: false, error: '未登录' }), { status: 401 });
  
  const email = await QUIZ_KV.get(`session:${match[1]}`);
  const ADMIN_EMAIL = 'caidebao2021@outlook.com'; 
  
  if (!email || email !== ADMIN_EMAIL) return new Response(JSON.stringify({ ok: false, error: '无权限' }), { status: 403 });

  try {
    let users = JSON.parse(await QUIZ_KV.get('admin:userlist') || '[]');
    if (users.length === 0) {
      users.push({ email: ADMIN_EMAIL, username: '超级管理员', createdAt: Date.now() });
      await QUIZ_KV.put('admin:userlist', JSON.stringify(users));
    }
    users.sort((a, b) => b.createdAt - a.createdAt);

    let verifyQueue = [];
    try {
      const qStr = await QUIZ_KV.get('admin:verify_queue');
      if (qStr) verifyQueue = JSON.parse(qStr);
    } catch(e) {}
    
    return new Response(JSON.stringify({ ok: true, users, verifyQueue }), { 
      headers: { 'Content-Type': 'application/json' } 
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

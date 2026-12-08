export async function onRequestGet(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) {
    return new Response(JSON.stringify({ ok: false, error: '未检测到登录凭证，请尝试重新登录' }), { status: 401 });
  }
  
  const token = match[1];
  const email = await QUIZ_KV.get(`session:${token}`);
  
  // ！！！检查这里是不是你的邮箱！！！
  const ADMIN_EMAIL = 'caidebao2021@outlook.com'; 
  
  if (!email) {
    return new Response(JSON.stringify({ ok: false, error: '登录已过期，请重新登录' }), { status: 401 });
  }
  if (email !== ADMIN_EMAIL) {
    return new Response(JSON.stringify({ ok: false, error: `无权限。当前登录账号是 [${email}]，要求管理员账号是 [${ADMIN_EMAIL}]` }), { status: 403 });
  }

  try {
    let listStr = await QUIZ_KV.get('admin:userlist');
    let users = listStr ? JSON.parse(listStr) : [];
    
    // 如果列表空，自动把你加进去
    if (users.length === 0 || !users.some(u => u.email === ADMIN_EMAIL)) {
      users.push({ email: ADMIN_EMAIL, createdAt: Date.now() - 10000 });
      await QUIZ_KV.put('admin:userlist', JSON.stringify(users));
    }
    
    users.sort((a, b) => b.createdAt - a.createdAt);
    
    return new Response(JSON.stringify({ ok: true, users }), { 
      headers: { 'Content-Type': 'application/json' } 
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

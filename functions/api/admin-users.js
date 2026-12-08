export async function onRequestGet(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) return new Response('未登录', { status: 401 });
  
  const token = match[1];
  const email = await QUIZ_KV.get(`session:${token}`);
  
  const ADMIN_EMAIL = 'caidebao2021@outlook.com';
  if (email !== ADMIN_EMAIL) return new Response('无权限', { status: 403 });

  try {
    let listStr = await QUIZ_KV.get('admin:userlist');
    let users = listStr ? JSON.parse(listStr) : [];
    
    // 防呆设计：如果列表是空的，或者没有管理员自己，自动补上
    if (users.length === 0 || !users.some(u => u.email === ADMIN_EMAIL)) {
      users.push({ email: ADMIN_EMAIL, createdAt: Date.now() - 10000 });
      await QUIZ_KV.put('admin:userlist', JSON.stringify(users));
    }
    
    // 按注册时间倒序排列（最新的在最前面）
    users.sort((a, b) => b.createdAt - a.createdAt);
    
    return new Response(JSON.stringify({ ok: true, users }), { 
      headers: { 'Content-Type': 'application/json' } 
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

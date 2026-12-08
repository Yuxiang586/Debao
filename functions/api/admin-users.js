export async function onRequestGet(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) return new Response('未登录', { status: 401 });
  
  const token = match[1];
  const email = await QUIZ_KV.get(`session:${token}`);
  
  // 记得把这里改成你的管理员邮箱
  const ADMIN_EMAIL = 'caidebao2021@outlook.com';
  if (email !== ADMIN_EMAIL) return new Response('无权限', { status: 403 });

  try {
    const listStr = await QUIZ_KV.get('admin:userlist');
    const users = listStr ? JSON.parse(listStr) : [];
    
    // 让最新注册的用户排在最前面
    users.sort((a, b) => b.createdAt - a.createdAt);
    
    return new Response(JSON.stringify({ ok: true, users }), { 
      headers: { 'Content-Type': 'application/json' } 
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

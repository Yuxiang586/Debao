export async function onRequestGet(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) return new Response(JSON.stringify({ ok: false, error: '未登录' }), { status: 401 });
  
  const email = await QUIZ_KV.get(`session:${match[1]}`);
  const ADMIN_EMAIL = 'caidebao2021@outlook.com'; 
  
  if (!email || email !== ADMIN_EMAIL) return new Response(JSON.stringify({ ok: false, error: '无权限' }), { status: 403 });

  try {
    // 1. 自愈逻辑：用户列表
    let users = [];
    try {
      const listStr = await QUIZ_KV.get('admin:userlist');
      if (listStr) {
        users = JSON.parse(listStr);
        if (!Array.isArray(users)) users = [];
      }
    } catch(e) { 
      users = []; // 遇到损坏的 JSON，直接重置
    }

    if (users.length === 0) {
      users.push({ email: ADMIN_EMAIL, username: '超级管理员', createdAt: Date.now() });
      await QUIZ_KV.put('admin:userlist', JSON.stringify(users));
    }
    users.sort((a, b) => b.createdAt - a.createdAt);

    // 2. 自愈逻辑：验证码队列
    let verifyQueue = [];
    try {
      const qStr = await QUIZ_KV.get('admin:verify_queue');
      if (qStr) {
        verifyQueue = JSON.parse(qStr);
        if (!Array.isArray(verifyQueue)) verifyQueue = [];
      }
    } catch(e) {
      verifyQueue = [];
    }
    
    return new Response(JSON.stringify({ ok: true, users, verifyQueue }), { 
      headers: { 'Content-Type': 'application/json' } 
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

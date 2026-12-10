export async function onRequestGet(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) return new Response(JSON.stringify({ ok: false, error: '未登录' }), { status: 401 });
  
  const email = await QUIZ_KV.get(`session:${match[1]}`);
  if (email !== 'caidebao2021@outlook.com') return new Response(JSON.stringify({ ok: false, error: '无权限' }), { status: 403 });

  try {
    let users = [];
    try { users = JSON.parse(await QUIZ_KV.get('admin:userlist') || '[]'); } catch(e) {}
    if (users.length === 0) {
      users.push({ email: 'caidebao2021@outlook.com', username: '超级管理员', createdAt: Date.now() });
      await QUIZ_KV.put('admin:userlist', JSON.stringify(users));
    }
    users.sort((a, b) => b.createdAt - a.createdAt);

    let verifyQueue = [];
    try { verifyQueue = JSON.parse(await QUIZ_KV.get('admin:verify_queue') || '[]'); } catch(e) {}

    let deleteQueue = [];
    try { deleteQueue = JSON.parse(await QUIZ_KV.get('admin:delete_queue') || '[]'); } catch(e) {}
    
    return new Response(JSON.stringify({ ok: true, users, verifyQueue, deleteQueue }), { 
      headers: { 'Content-Type': 'application/json' } 
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

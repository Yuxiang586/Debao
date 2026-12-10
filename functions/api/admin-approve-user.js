export async function onRequestPost(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) return new Response(JSON.stringify({ ok: false, error: '未登录' }), { status: 401 });
  
  const adminEmail = await QUIZ_KV.get(`session:${match[1]}`);
  if (adminEmail !== 'caidebao2021@outlook.com') return new Response(JSON.stringify({ ok: false, error: '无权限' }), { status: 403 });

  try {
    const { targetEmail } = await request.json();

    // 1. 清理用户数据
    try { await QUIZ_KV.delete(`user:${targetEmail}`); } catch(e){}
    try { await QUIZ_KV.delete(`banks:${targetEmail}`); } catch(e){}
    // 这里不删 session，因为可能还有效，但 user 已经删了，查不到人就会踢下线

    // 2. 从列表中移除
    let users = JSON.parse(await QUIZ_KV.get('admin:userlist') || '[]');
    users = users.filter(u => u.email !== targetEmail);
    await QUIZ_KV.put('admin:userlist', JSON.stringify(users));

    // 3. 从队列移除
    let deleteQueue = JSON.parse(await QUIZ_KV.get('admin:delete_queue') || '[]');
    deleteQueue = deleteQueue.filter(d => d.email !== targetEmail);
    await QUIZ_KV.put('admin:delete_queue', JSON.stringify(deleteQueue));

    return new Response(JSON.stringify({ ok: true, message: '注销成功' }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

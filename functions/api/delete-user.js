export async function onRequestPost(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) return new Response(JSON.stringify({ ok: false, error: '未登录' }), { status: 401 });
  
  const email = await QUIZ_KV.get(`session:${match[1]}`);
  if (!email) return new Response(JSON.stringify({ ok: false, error: '登录已过期' }), { status: 401 });

  try {
    const { password } = await request.json();
    const userStr = await QUIZ_KV.get(`user:${email}`);
    if (!userStr) throw new Error('用户不存在');
    
    const userData = JSON.parse(userStr);
    if (userData.password !== btoa(password)) {
      return new Response(JSON.stringify({ ok: false, error: '密码错误' }), { status: 400 });
    }

    // 标记用户状态
    userData.status = 'pending_delete';
    await QUIZ_KV.put(`user:${email}`, JSON.stringify(userData));

    // 更新用户列表状态
    let users = JSON.parse(await QUIZ_KV.get('admin:userlist') || '[]');
    const uIdx = users.findIndex(u => u.email === email);
    if (uIdx >= 0) { users[uIdx].status = 'pending_delete'; await QUIZ_KV.put('admin:userlist', JSON.stringify(users)); }

    // 推入注销队列
    let deleteQueue = JSON.parse(await QUIZ_KV.get('admin:delete_queue') || '[]');
    deleteQueue = deleteQueue.filter(d => d.email !== email);
    deleteQueue.unshift({ email, username: userData.username, applyTime: Date.now() });
    await QUIZ_KV.put('admin:delete_queue', JSON.stringify(deleteQueue));

    return new Response(JSON.stringify({ ok: true, message: '申请已提交' }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

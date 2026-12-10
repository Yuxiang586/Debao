export async function onRequestPost(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) return new Response(JSON.stringify({ ok: false, error: '请先登录' }), { status: 401 });
  
  const adminEmail = await QUIZ_KV.get(`session:${match[1]}`);
  if (adminEmail !== 'caidebao2021@outlook.com') return new Response(JSON.stringify({ ok: false, error: '无权限' }), { status: 403 });

  try {
    const { targetEmail, action } = await request.json(); // action: 'approve_delete' | 'reject_delete' | 'direct_delete'
    if (!targetEmail) throw new Error('缺少目标邮箱');
    if (targetEmail === 'caidebao2021@outlook.com') throw new Error('不能删除管理员');

    if (action === 'approve_delete' || action === 'direct_delete') {
      // 1. 删除用户数据
      try { await QUIZ_KV.delete(`user:${targetEmail}`); } catch(e) {}
      // 2. 删除该用户的云端题库
      try { await QUIZ_KV.delete(`banks:${targetEmail}`); } catch(e) {}
      // 3. 从用户列表移除
      try {
        let users = JSON.parse(await QUIZ_KV.get('admin:userlist') || '[]');
        users = users.filter(u => u.email !== targetEmail);
        await QUIZ_KV.put('admin:userlist', JSON.stringify(users));
      } catch(e) {}
    }

    // 4. 从注销队列移除（拒绝或同意都需要移出队列）
    try {
      let queue = JSON.parse(await QUIZ_KV.get('admin:delete_queue') || '[]');
      queue = queue.filter(item => item.email !== targetEmail);
      await QUIZ_KV.put('admin:delete_queue', JSON.stringify(queue));
    } catch(e) {}

    return new Response(JSON.stringify({ ok: true, message: '操作成功' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

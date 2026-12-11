export async function onRequestPost(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) return new Response(JSON.stringify({ ok: false, error: '请先登录' }), { status: 401 });
  
  const adminEmail = await QUIZ_KV.get(`session:${match[1]}`);
  if (adminEmail !== 'caidebao2021@outlook.com') return new Response(JSON.stringify({ ok: false, error: '无权限' }), { status: 403 });

  try {
    const { email } = await request.json();
    if (!email) throw new Error('缺少邮箱');

    // 1. 删除实际的验证码
    try { await QUIZ_KV.delete(`verify:code:${email}`); } catch(e) {}
    // 2. 从队列移除
    try {
      let queue = JSON.parse(await QUIZ_KV.get('admin:verify_queue') || '[]');
      queue = queue.filter(item => item.email !== email);
      await QUIZ_KV.put('admin:verify_queue', JSON.stringify(queue));
    } catch(e) {}

    return new Response(JSON.stringify({ ok: true, message: '验证码已作废' }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

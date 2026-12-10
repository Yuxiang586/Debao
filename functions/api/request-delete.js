export async function onRequestPost(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) return new Response(JSON.stringify({ ok: false, error: '请先登录' }), { status: 401 });
  
  const email = await QUIZ_KV.get(`session:${match[1]}`);
  if (!email) return new Response(JSON.stringify({ ok: false, error: '登录已过期' }), { status: 401 });
  if (email === 'caidebao2021@outlook.com') return new Response(JSON.stringify({ ok: false, error: '管理员账号不可注销' }), { status: 403 });

  try {
    const { password } = await request.json();
    if (!password) throw new Error('请输入密码确认');

    const userStr = await QUIZ_KV.get(`user:${email}`);
    if (!userStr) throw new Error('用户不存在');
    const userData = JSON.parse(userStr);
    
    if (userData.password !== btoa(password)) {
      return new Response(JSON.stringify({ ok: false, error: '密码错误，无法申请注销' }), { status: 400 });
    }

    // 写入注销审核队列
    let queue = [];
    try {
      const qStr = await QUIZ_KV.get('admin:delete_queue');
      if (qStr) queue = JSON.parse(qStr);
    } catch(e) {}
    
    // 避免重复申请
    if (!queue.some(item => item.email === email)) {
      queue.push({ email, username: userData.username || '未命名', time: Date.now() });
      await QUIZ_KV.put('admin:delete_queue', JSON.stringify(queue));
    }

    return new Response(JSON.stringify({ ok: true, message: '申请已提交，请等待管理员审核' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

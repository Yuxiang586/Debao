export async function onRequestPost(context) {
  const { request } = context;
  try {
    const { email, username } = await request.json();
    if (!email) throw new Error('请填写邮箱');
    if (!username) throw new Error('请填写用户名');

    const coolKey = `verify:cool:${email}`;
    if (await QUIZ_KV.get(coolKey)) {
      return new Response(JSON.stringify({ ok: false, error: '申请过于频繁，请稍后再试' }), { status: 429 });
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const codeKey = `verify:code:${email}`;
    
    // 验证码1小时有效，冷却期360秒
    await QUIZ_KV.put(codeKey, code, { expirationTtl: 3600 });
    await QUIZ_KV.put(coolKey, '1', { expirationTtl: 360 });

    // 推入管理员队列，记录真实用户名
    let queue = [];
    try {
      const qStr = await QUIZ_KV.get('admin:verify_queue');
      if (qStr) queue = JSON.parse(qStr);
    } catch(e) {}
    
    queue = queue.filter(item => item.email !== email);
    queue.unshift({ email, username, code, time: Date.now() });
    if (queue.length > 50) queue = queue.slice(0, 50);
    
    await QUIZ_KV.put('admin:verify_queue', JSON.stringify(queue));

    return new Response(JSON.stringify({ ok: true, message: '验证码已发送至管理员' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

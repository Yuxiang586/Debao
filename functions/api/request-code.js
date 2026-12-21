export async function onRequestPost(context) {
  const { request } = context;
  try {
    const { email, username, purpose } = await request.json();
    if (!email) throw new Error('请填写邮箱');
    const isReset = purpose === 'reset';
    if (!isReset && !username) throw new Error('请填写用户名');

    if (isReset) {
      const userStr = await QUIZ_KV.get(`user:${email}`);
      if (!userStr) throw new Error('该邮箱未注册');
    }

    const coolKey = `verify:cool:${email}`;
    if (await QUIZ_KV.get(coolKey)) {
      return new Response(JSON.stringify({ ok: false, error: '申请过于频繁，请稍后再试' }), { status: 429 });
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const codeKey = `verify:code:${email}`;
    await QUIZ_KV.put(codeKey, code, { expirationTtl: 3600 });
    await QUIZ_KV.put(coolKey, '1', { expirationTtl: 360 });

    let displayUsername = username || '';
    if (isReset && !displayUsername) {
      try {
        const userStr = await QUIZ_KV.get(`user:${email}`);
        if (userStr) {
          const userData = JSON.parse(userStr);
          displayUsername = userData.username || '同学';
        }
      } catch(e) {}
    }
    if (!displayUsername) displayUsername = '同学';

    let queue = [];
    try {
      const qStr = await QUIZ_KV.get('admin:verify_queue');
      if (qStr) queue = JSON.parse(qStr);
    } catch(e) {}

    queue = queue.filter(item => item.email !== email);
    queue.unshift({ email, username: displayUsername, code, time: Date.now(), purpose: isReset ? 'reset' : 'register' });
    if (queue.length > 50) queue = queue.slice(0, 50);

    await QUIZ_KV.put('admin:verify_queue', JSON.stringify(queue));

    return new Response(JSON.stringify({ ok: true, message: '验证码已发送至管理员' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

function makeToken() {
  try {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID();
    }
  } catch (e) {}
  return Math.random().toString(36).slice(2) +
    Date.now().toString(36) +
    Math.random().toString(36).slice(2);
}

export async function onRequestPost(context) {
  const { request } = context;
  try {
    const { email, password, verifyCode, username } = await request.json();
    if (!email || !password || !verifyCode || !username) {
      throw new Error('请填写所有必填项');
    }

    if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/.test(password)) {
      throw new Error('密码至少6位，且必须包含字母和数字');
    }

    const codeKey = `verify:code:${email}`;
    const savedCode = await QUIZ_KV.get(codeKey);
    if (!savedCode || savedCode !== verifyCode) {
      throw new Error('验证码错误或已过期');
    }

    const userKey = `user:${email}`;
    if (await QUIZ_KV.get(userKey)) throw new Error('该邮箱已注册');

    const userData = {
      email,
      username,
      password: btoa(password),
      createdAt: Date.now()
    };
    await QUIZ_KV.put(userKey, JSON.stringify(userData));

    try {
      let users = JSON.parse(await QUIZ_KV.get('admin:userlist') || '[]');
      users.push({ email, username, createdAt: Date.now() });
      await QUIZ_KV.put('admin:userlist', JSON.stringify(users));
    } catch (e) {}

    try {
      await QUIZ_KV.delete(codeKey);
      await QUIZ_KV.delete(`verify:cool:${email}`);

      let queue = JSON.parse(await QUIZ_KV.get('admin:verify_queue') || '[]');
      queue = queue.filter(item => item.email !== email);
      await QUIZ_KV.put('admin:verify_queue', JSON.stringify(queue));
    } catch (e) {}

    const token = makeToken();
    await QUIZ_KV.put(`session:${token}`, email, { expirationTtl: 86400 * 7 });

    return new Response(JSON.stringify({ ok: true, username }), {
      headers: {
        'Content-Type': 'application/json',
        'Set-Cookie': `auth_token=${token}; HttpOnly; Path=/; Max-Age=604800; SameSite=Lax`
      }
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

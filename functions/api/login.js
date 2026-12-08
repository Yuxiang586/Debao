export async function onRequestPost(context) {
  const { request } = context;
  try {
    const { email, password } = await request.json();
    if (!email || !password) throw new Error('请填写邮箱和密码');

    const failKey = `fail:${email}`;
    let failData = await QUIZ_KV.get(failKey, { type: 'json' }) || { count: 0, lockUntil: 0 };

    if (failData.lockUntil > Date.now()) {
      const hours = Math.ceil((failData.lockUntil - Date.now()) / 3600000);
      return new Response(JSON.stringify({ ok: false, error: `密码错误次数过多，请 ${hours} 小时后再试` }), { status: 429 });
    }

    const userStr = await QUIZ_KV.get(`user:${email}`);
    if (!userStr) {
      failData.count++;
      if (failData.count >= 5) failData.lockUntil = Date.now() + 24 * 3600000;
      await QUIZ_KV.put(failKey, JSON.stringify(failData), { expirationTtl: 86400 });
      return new Response(JSON.stringify({ ok: false, error: '账号或密码错误' }), { status: 400 });
    }

    const userData = JSON.parse(userStr);
    if (userData.password !== btoa(password)) {
      failData.count++;
      if (failData.count >= 5) failData.lockUntil = Date.now() + 24 * 3600000;
      await QUIZ_KV.put(failKey, JSON.stringify(failData), { expirationTtl: 86400 });
      return new Response(JSON.stringify({ ok: false, error: '账号或密码错误' }), { status: 400 });
    }

    await QUIZ_KV.delete(failKey);
    const token = btoa(`${email}:${Date.now()}`);
    await QUIZ_KV.put(`session:${token}`, email, { expirationTtl: 86400 * 7 });

    return new Response(JSON.stringify({ ok: true, username: userData.username || '未命名' }), {
      headers: {
        'Content-Type': 'application/json',
        'Set-Cookie': `auth_token=${token}; HttpOnly; Path=/; Max-Age=604800; SameSite=Lax`
      }
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

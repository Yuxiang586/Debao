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
    const { email, password } = await request.json();
    if (!email || !password) throw new Error('请填写邮箱和密码');

    const failKey = `fail:${email}`;
    let failData = { count: 0, lockUntil: 0 };

    try {
      const failStr = await QUIZ_KV.get(failKey);
      if (failStr) failData = JSON.parse(failStr);
    } catch (e) {}

    if (failData.lockUntil > Date.now()) {
      const hours = Math.ceil((failData.lockUntil - Date.now()) / 3600000);
      return new Response(JSON.stringify({
        ok: false,
        error: `密码错误次数过多，请 ${hours} 小时后再试`
      }), {
        status: 429,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const userStr = await QUIZ_KV.get(`user:${email}`);
    if (!userStr) {
      return new Response(JSON.stringify({ ok: false, error: '账号或密码错误' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const userData = JSON.parse(userStr);
    if (userData.password !== btoa(password)) {
      failData.count++;
      if (failData.count >= 5) failData.lockUntil = Date.now() + 24 * 3600000;
      try {
        await QUIZ_KV.put(failKey, JSON.stringify(failData), { expirationTtl: 86400 });
      } catch (e) {}
      return new Response(JSON.stringify({ ok: false, error: '账号或密码错误' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    try {
      await QUIZ_KV.put(failKey, JSON.stringify({ count: 0, lockUntil: 0 }));
    } catch (e) {}

    const token = makeToken();
    try {
      await QUIZ_KV.put(`session:${token}`, email, { expirationTtl: 86400 * 7 });
    } catch (e) {}

    return new Response(JSON.stringify({
      ok: true,
      username: userData.username || '未命名'
    }), {
      headers: {
        'Content-Type': 'application/json',
        'Set-Cookie': `auth_token=${token}; HttpOnly; Path=/; Max-Age=604800; SameSite=Lax`
      }
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

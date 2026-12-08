export async function onRequestPost(context) {
  const { request } = context;
  try {
    const { email, password, inviteCode, username } = await request.json();
    if (!email || !password || !inviteCode || !username) throw new Error('请填写所有必填项');
    
    // 密码格式校验：6位以上，包含字母和数字
    if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/.test(password)) {
      throw new Error('密码至少6位，且必须包含字母和数字');
    }

    const inviteKey = `invite:${inviteCode}`;
    if (!(await QUIZ_KV.get(inviteKey))) throw new Error('邀请码无效或已使用');

    const userKey = `user:${email}`;
    if (await QUIZ_KV.get(userKey)) throw new Error('该邮箱已注册');

    const userData = { email, username, password: btoa(password), createdAt: Date.now() };
    await QUIZ_KV.put(userKey, JSON.stringify(userData));

    try {
      let users = JSON.parse(await QUIZ_KV.get('admin:userlist') || '[]');
      users.push({ email, username, createdAt: Date.now() });
      await QUIZ_KV.put('admin:userlist', JSON.stringify(users));
    } catch(e) {}

    try { await QUIZ_KV.delete(inviteKey); } catch(e) {}

    // 注册后直接下发 Cookie 自动登录
    const token = btoa(`${email}:${Date.now()}`);
    await QUIZ_KV.put(`session:${token}`, email, { expirationTtl: 86400 * 7 });
    
    return new Response(JSON.stringify({ ok: true, username }), {
      headers: {
        'Content-Type': 'application/json',
        'Set-Cookie': `auth_token=${token}; HttpOnly; Path=/; Max-Age=604800; SameSite=Lax`
      }
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 400 });
  }
}

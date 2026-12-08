export async function onRequestPost(context) {
  const { request } = context;
  
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return new Response(JSON.stringify({ ok: false, error: '请填写邮箱和密码' }), { status: 400 });
    }

    // 1. 查找用户
    const userKey = `user:${email}`;
    const userStr = await QUIZ_KV.get(userKey);
    
    if (!userStr) {
      return new Response(JSON.stringify({ ok: false, error: '账号或密码错误' }), { status: 400 });
    }

    const userData = JSON.parse(userStr);

    // 2. 校验密码
    if (userData.password !== btoa(password)) {
      return new Response(JSON.stringify({ ok: false, error: '账号或密码错误' }), { status: 400 });
    }

    // 3. 生成一个简易的 Token (实际应用中应使用 JWT)
    const token = btoa(`${email}:${Date.now()}`);
    
    // 可以把 Token 存到 KV 里，用于后续校验（可选）
    await QUIZ_KV.put(`session:${token}`, email, { expirationTtl: 86400 * 7 }); // 7天过期

    // 4. 返回成功，并设置 HttpOnly Cookie
    return new Response(JSON.stringify({ ok: true, message: '登录成功' }), {
      headers: {
        'Content-Type': 'application/json',
        'Set-Cookie': `auth_token=${token}; HttpOnly; Path=/; Max-Age=604800; SameSite=Lax`
      }
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

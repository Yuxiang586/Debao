export async function onRequestPost(context) {
  const { request } = context;
  
  try {
    const body = await request.json();
    const { email, password, inviteCode } = body;

    if (!email || !password || !inviteCode) {
      return new Response(JSON.stringify({ ok: false, error: '请填写完整信息' }), { status: 400 });
    }

    // 1. 校验邀请码
    const inviteKey = `invite:${inviteCode}`;
    const inviteData = await QUIZ_KV.get(inviteKey);
    
    if (!inviteData) {
      return new Response(JSON.stringify({ ok: false, error: '邀请码无效或已被使用' }), { status: 400 });
    }

    // 2. 检查邮箱是否已注册
    const userKey = `user:${email}`;
    const existUser = await QUIZ_KV.get(userKey);
    if (existUser) {
      return new Response(JSON.stringify({ ok: false, error: '该邮箱已注册' }), { status: 400 });
    }

    // 3. 创建用户 (密码做简单的 Base64 处理，防止明文存储)
    const userData = {
      email: email,
      password: btoa(password), // 简单编码
      createdAt: Date.now()
    };
    
    await QUIZ_KV.put(userKey, JSON.stringify(userData));

    // 4. 销毁邀请码 (标记为已使用，或直接删除)
    await QUIZ_KV.delete(inviteKey);

    return new Response(JSON.stringify({ ok: true, message: '注册成功' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

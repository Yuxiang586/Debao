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

    // 3. 创建用户
    const userData = {
      email: email,
      password: btoa(password),
      createdAt: Date.now()
    };
    await QUIZ_KV.put(userKey, JSON.stringify(userData));

    // 4. 将用户加入管理员列表（新增）
    try {
      const listStr = await QUIZ_KV.get('admin:userlist');
      let users = listStr ? JSON.parse(listStr) : [];
      if (!users.some(u => u.email === email)) {
        users.push({ email: email, createdAt: Date.now() });
        await QUIZ_KV.put('admin:userlist', JSON.stringify(users));
      }
    } catch(e) { console.error('更新用户列表失败', e); }

    // 5. 销毁邀请码（加入 try-catch 容错，防止报错导致注册失败）
    try {
      await QUIZ_KV.delete(inviteKey);
    } catch (e) {
      console.error('删除邀请码失败，但不影响注册', e);
    }

    return new Response(JSON.stringify({ ok: true, message: '注册成功' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

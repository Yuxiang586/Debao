export async function onRequestPost(context) {
  const { request } = context;
  try {
    const { email, newPassword, verifyCode } = await request.json();
    if (!email || !newPassword || !verifyCode) throw new Error('请填写完整');
    if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/.test(newPassword)) {
      throw new Error('新密码至少6位，且包含字母和数字');
    }

    const codeKey = `verify:code:${email}`;
    const savedCode = await QUIZ_KV.get(codeKey);
    if (!savedCode || savedCode !== verifyCode) {
      throw new Error('验证码错误或已过期');
    }

    const userKey = `user:${email}`;
    const userStr = await QUIZ_KV.get(userKey);
    if (!userStr) throw new Error('该邮箱未注册');

    const userData = JSON.parse(userStr);
    userData.password = btoa(newPassword);
    await QUIZ_KV.put(userKey, JSON.stringify(userData));

    try { await QUIZ_KV.delete(codeKey); } catch(e) {}
    try { await QUIZ_KV.delete(`verify:cool:${email}`); } catch(e) {}
    try {
      let queue = JSON.parse(await QUIZ_KV.get('admin:verify_queue') || '[]');
      queue = queue.filter(item => item.email !== email);
      await QUIZ_KV.put('admin:verify_queue', JSON.stringify(queue));
    } catch(e) {}
    try { await QUIZ_KV.delete(`fail:${email}`); } catch(e) {}

    return new Response(JSON.stringify({ ok: true, message: '密码重置成功' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 400 });
  }
}

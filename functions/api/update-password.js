export async function onRequestPost(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) {
    return new Response(JSON.stringify({ ok: false, error: '请先登录' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const email = await QUIZ_KV.get(`session:${match[1]}`);
  if (!email) {
    return new Response(JSON.stringify({ ok: false, error: '登录已过期' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const { oldPassword, newPassword } = await request.json();
    if (!oldPassword || !newPassword) throw new Error('请填写完整');

    if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/.test(newPassword)) {
      throw new Error('新密码至少6位，且包含字母和数字');
    }

    const userStr = await QUIZ_KV.get(`user:${email}`);
    if (!userStr) throw new Error('用户不存在');

    const userData = JSON.parse(userStr);
    if (userData.password !== btoa(oldPassword)) {
      throw new Error('旧密码错误');
    }

    userData.password = btoa(newPassword);
    await QUIZ_KV.put(`user:${email}`, JSON.stringify(userData));

    return new Response(JSON.stringify({ ok: true, message: '密码修改成功' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

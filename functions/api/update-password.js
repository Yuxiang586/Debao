export async function onRequestPost(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) return new Response(JSON.stringify({ ok: false, error: '请先登录' }), { status: 401 });
  
  const token = match[1];
  const email = await QUIZ_KV.get(`session:${token}`);
  if (!email) return new Response(JSON.stringify({ ok: false, error: '登录已过期' }), { status: 401 });

  try {
    const body = await request.json();
    const { oldPassword, newPassword } = body;
    
    if (!oldPassword || !newPassword) throw new Error('参数不完整');
    
    // 后端密码规范校验
    if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/.test(newPassword)) {
      return new Response(JSON.stringify({ ok: false, error: '新密码至少6位，且必须包含字母和数字' }), { status: 400 });
    }

    const userKey = `user:${email}`;
    const userStr = await QUIZ_KV.get(userKey);
    if (!userStr) throw new Error('用户不存在');
    
    const userData = JSON.parse(userStr);
    if (userData.password !== btoa(oldPassword)) {
      return new Response(JSON.stringify({ ok: false, error: '原密码错误' }), { status: 400 });
    }

    userData.password = btoa(newPassword);
    await QUIZ_KV.put(userKey, JSON.stringify(userData));
    
    return new Response(JSON.stringify({ ok: true, message: '密码修改成功' }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

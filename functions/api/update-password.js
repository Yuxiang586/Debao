export async function onRequestPost(context) {
  const { request } = context;
  try {
    const cookieHeader = request.headers.get('Cookie') || '';
    const match = cookieHeader.match(/auth_token=([^;]+)/);
    if (!match) return new Response(JSON.stringify({ ok: false, error: '请先登录' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
    
    const token = match[1];
    let email;
    try {
      email = await QUIZ_KV.get(`session:${token}`);
    } catch (e) {
      return new Response(JSON.stringify({ ok: false, error: '数据库读取超时' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }

    if (!email) return new Response(JSON.stringify({ ok: false, error: '登录已过期，请重新登录' }), { status: 401, headers: { 'Content-Type': 'application/json' } });

    const body = await request.json();
    const { oldPassword, newPassword } = body;
    if (!oldPassword || !newPassword) throw new Error('参数不完整');
    
    // 密码规范校验
    if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/.test(newPassword)) {
      return new Response(JSON.stringify({ ok: false, error: '新密码至少6位，且必须包含字母和数字' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    const userKey = `user:${email}`;
    const userStr = await QUIZ_KV.get(userKey);
    if (!userStr) throw new Error('用户不存在');
    
    const userData = JSON.parse(userStr);
    
    // 校验旧密码
    if (userData.password !== btoa(oldPassword)) {
      return new Response(JSON.stringify({ ok: false, error: '原密码错误' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    // 写入新密码
    userData.password = btoa(newPassword);
    try {
      await QUIZ_KV.put(userKey, JSON.stringify(userData));
    } catch (e) {
      return new Response(JSON.stringify({ ok: false, error: '云端数据库写入失败，请重试' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }
    
    return new Response(JSON.stringify({ ok: true, message: '密码修改成功' }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message || '服务器内部错误' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}

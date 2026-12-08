export async function onRequestGet(context) {
  const { request } = context;

  // 1. 鉴权：从 Cookie 中获取当前用户
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) {
    return new Response(JSON.stringify({ ok: false, error: '请先登录' }), { status: 401 });
  }
  
  const token = match[1];
  const email = await QUIZ_KV.get(`session:${token}`);
  
  // 2. 校验管理员身份（请把这里改成你自己的管理员邮箱）
  const ADMIN_EMAIL = 'caidebao2021@outlook.com'; 
  if (email !== ADMIN_EMAIL) {
    return new Response(JSON.stringify({ ok: false, error: '无权限操作' }), { status: 403 });
  }

  // 3. 生成一个 6 位随机邀请码
  const code = Math.random().toString(36).slice(2, 8).toUpperCase();
  const inviteKey = `invite:${code}`;
  
  // 存入 KV，有效期 30 天
  await QUIZ_KV.put(inviteKey, 'valid', { expirationTtl: 86400 * 30 });

  return new Response(JSON.stringify({ ok: true, inviteCode: code }), {
    headers: { 'Content-Type': 'application/json' }
  });
}

export async function onRequestGet(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) return new Response('未登录', { status: 401 });
  
  const token = match[1];
  const email = await QUIZ_KV.get(`session:${token}`);
  const ADMIN_EMAIL = 'caidebao2021@outlook.com';
  if (email !== ADMIN_EMAIL) return new Response('无权限', { status: 403 });

  try {
    // 简易获取所有 user: 开头的键（受限于 KV 无分页，这里假设用户不多，如果多需要引入游标）
    // 注意：标准 KV 没有 list API，这里为了兼容 EdgeOne 采用简单的全量拉取，或者直接返回测试提示。
    // 由于 EdgeOne KV 不支持前缀查询，我们需要一个专门存储用户列表的键。
    const listStr = await QUIZ_KV.get('admin:userlist');
    const users = listStr ? JSON.parse(listStr) : [];
    return new Response(JSON.stringify({ ok: true, users }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

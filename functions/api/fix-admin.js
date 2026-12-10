export async function onRequest(context) {
  const ADMIN_EMAIL = 'caidebao2021@outlook.com';
  const newPassword = 'Admin123456'; // 临时新密码

  try {
    // 1. 强行重置防爆破锁定（不用 delete，直接覆盖为解锁状态）
    await QUIZ_KV.put(`fail:${ADMIN_EMAIL}`, JSON.stringify({ count: 0, lockUntil: 0 }));

    // 2. 强行重置用户表里的密码为 Admin123456
    const userKey = `user:${ADMIN_EMAIL}`;
    let userData = { email: ADMIN_EMAIL, username: '超级管理员', password: btoa(newPassword), createdAt: Date.now() };
    
    try {
      const oldStr = await QUIZ_KV.get(userKey);
      if (oldStr) {
        const oldData = JSON.parse(oldStr);
        oldData.password = btoa(newPassword);
        userData = oldData;
      }
    } catch(e){}

    await QUIZ_KV.put(userKey, JSON.stringify(userData));

    // 3. 确保在管理员列表中
    try {
      let users = JSON.parse(await QUIZ_KV.get('admin:userlist') || '[]');
      if (!users.some(u => u.email === ADMIN_EMAIL)) {
        users.push({ email: ADMIN_EMAIL, username: '超级管理员', createdAt: Date.now() });
        await QUIZ_KV.put('admin:userlist', JSON.stringify(users));
      }
    } catch(e){}

    return new Response(`✅ 管理员账号已恢复！\n锁定已解除。\n新密码为：${newPassword}\n请前往网站登录。`, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  } catch (e) {
    return new Response('恢复失败：' + e.message, { status: 500 });
  }
}

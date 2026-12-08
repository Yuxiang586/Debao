export async function onRequest(context) {
  const userKey = `user:caidebao2021@outlook.com`;
  const userStr = await QUIZ_KV.get(userKey);
  if (!userStr) return new Response('用户不存在');
  
  const userData = JSON.parse(userStr);
  userData.password = "QEJNVzRNcG93ZXI="; // 这是 @BMW4Mpower 的 Base64 编码
  
  await QUIZ_KV.put(userKey, JSON.stringify(userData));
  return new Response('密码已成功修改为 @BMW4Mpower！');
}

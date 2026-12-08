export async function onRequestGet(context) {
  // 生成一个 6 位随机邀请码
  const code = Math.random().toString(36).slice(2, 8).toUpperCase();
  const inviteKey = `invite:${code}`;
  
  // 存入 KV，有效期 30 天
  await QUIZ_KV.put(inviteKey, 'valid', { expirationTtl: 86400 * 30 });

  return new Response(JSON.stringify({ ok: true, inviteCode: code }), {
    headers: { 'Content-Type': 'application/json' }
  });
}

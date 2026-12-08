export async function onRequest(context) {
  const { QUIZ_KV } = context.env;
  if (!QUIZ_KV) {
    return new Response(JSON.stringify({ ok: false, error: 'QUIZ_KV 未绑定' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
  const testKey = 'test:hello';
  await QUIZ_KV.put(testKey, 'EdgeOne KV works!');
  const value = await QUIZ_KV.get(testKey);
  return new Response(JSON.stringify({ ok: true, value }), {
    headers: { 'Content-Type': 'application/json' }
  });
}

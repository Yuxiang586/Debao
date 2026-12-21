export async function onRequest(context) {
  try {
    const testKey = 'test:hello';
    await QUIZ_KV.put(testKey, 'EdgeOne KV works!', { expirationTtl: 3600 });
    const value = await QUIZ_KV.get(testKey);
    return new Response(JSON.stringify({ ok: true, value }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

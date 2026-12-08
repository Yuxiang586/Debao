export async function onRequest(context) {
  // 直接使用全局变量 QUIZ_KV，而不是 context.env.QUIZ_KV
  try {
    const testKey = 'test:hello';
    // 注意：这里直接调用 QUIZ_KV
    await QUIZ_KV.put(testKey, 'EdgeOne KV works!');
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

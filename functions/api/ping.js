export async function onRequest(context) {
  const { QUIZ_KV } = context.env;
  
  // 1. 检查 KV 是否绑定成功
  if (!QUIZ_KV) {
    return new Response(JSON.stringify({ ok: false, error: 'QUIZ_KV 未绑定，请检查控制台设置' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    // 2. 尝试写入一条测试数据
    const testKey = 'test:hello';
    await QUIZ_KV.put(testKey, 'EdgeOne KV works!');
    
    // 3. 尝试读取刚才写入的数据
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

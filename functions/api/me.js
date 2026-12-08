export async function onRequestGet(context) {
  const { request } = context;
  
  try {
    const cookieHeader = request.headers.get('Cookie') || '';
    const match = cookieHeader.match(/auth_token=([^;]+)/);
    
    if (!match) {
      return new Response(JSON.stringify({ ok: false, error: '未登录' }), { status: 401 });
    }

    const token = match[1];
    
    // 去 KV 里查这个 Token 对应的邮箱
    const email = await QUIZ_KV.get(`session:${token}`);
    
    if (!email) {
      return new Response(JSON.stringify({ ok: false, error: '登录已过期' }), { status: 401 });
    }

    return new Response(JSON.stringify({ ok: true, email }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}

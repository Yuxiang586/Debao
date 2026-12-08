export async function onRequest(context) {
  const { request } = context;
  const method = request.method;

  if (method === 'GET') {
    const text = await QUIZ_KV.get('site:notice') || '';
    return new Response(JSON.stringify({ ok: true, text }), { headers: { 'Content-Type': 'application/json' } });
  }

  if (method === 'POST') {
    // 鉴权（略写，确保是管理员）
    const cookieHeader = request.headers.get('Cookie') || '';
    const match = cookieHeader.match(/auth_token=([^;]+)/);
    const email = await QUIZ_KV.get(`session:${match[1]}`);
    if (email !== 'caidebao2021@outlook.com') return new Response('无权限', { status: 403 });

    const { text } = await request.json();
    await QUIZ_KV.put('site:notice', text);
    return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
  }
}

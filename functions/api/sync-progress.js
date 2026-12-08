export async function onRequest(context) {
  const { request } = context;
  const method = request.method;
  
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  const email = await QUIZ_KV.get(`session:${match[1]}`);
  if (!email) return new Response('未登录', { status: 401 });

  const progressKey = `progress:${email}`;

  if (method === 'POST') {
    const { progress } = await request.json();
    await QUIZ_KV.put(progressKey, JSON.stringify(progress));
    return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
  }

  if (method === 'GET') {
    const data = await QUIZ_KV.get(progressKey);
    return new Response(JSON.stringify({ ok: true, progress: data ? JSON.parse(data) : {} }), { headers: { 'Content-Type': 'application/json' } });
  }
}

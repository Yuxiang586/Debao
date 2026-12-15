export async function onRequestGet(context) {
  const { request } = context;
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(/auth_token=([^;]+)/);
  if (!match) {
    return new Response(JSON.stringify({ ok: false, error: '未登录' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const email = await QUIZ_KV.get(`session:${match[1]}`);
  if (email !== 'caidebao2021@outlook.com') {
    return new Response(JSON.stringify({ ok: false, error: '无权限' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    let users = [];
    try {
      users = JSON.parse(await QUIZ_KV.get('admin:userlist') || '[]');
    } catch (e) {
      users = [];
    }

    if (users.length === 0) {
      users.push({
        email: 'caidebao2021@outlook.com',
        username: '超级管理员',
        createdAt: Date.now()
      });
    }

    users.sort((a, b) => b.createdAt - a.createdAt);

    let rawQueue = [];
    try {
      rawQueue = JSON.parse(await QUIZ_KV.get('admin:verify_queue') || '[]');
    } catch (e) {
      rawQueue = [];
    }

    const validQueue = [];
    for (const item of rawQueue) {
      const realCode = await QUIZ_KV.get(`verify:code:${item.email}`);
      if (realCode && realCode === item.code) {
        validQueue.push(item);
      }
    }

    let deleteQueue = [];
    try {
      deleteQueue = JSON.parse(await QUIZ_KV.get('admin:delete_queue') || '[]');
    } catch (e) {
      deleteQueue = [];
    }

    return new Response(JSON.stringify({
      ok: true,
      users,
      verifyQueue: validQueue,
      deleteQueue
    }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const payload = {
      ok: true,
      project: 'cloudflare-workers-starter',
      host: url.host,
      path: url.pathname,
      message: 'Hello from an AI Village Cloudflare Worker starter.',
      hint: 'Edit src/index.js, then deploy from GitHub Actions.'
    };
    return new Response(JSON.stringify(payload, null, 2), {
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store'
      }
    });
  }
};

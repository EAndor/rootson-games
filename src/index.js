import { onRequest } from "../functions/api/[[path]].js";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api")) {
      const params = {
        path: url.pathname.replace(/^\/api\/?/, "").split("/").filter(Boolean),
      };
      return onRequest({
        request,
        env,
        ctx,
        params,
        data: {},
        next: () => new Response("Not found", { status: 404 }),
      });
    }

    const res = await env.ASSETS.fetch(request);
    const hasExtension = /\.[a-z0-9]+$/i.test(url.pathname);

    if (
      res.status === 404 &&
      (request.method === "GET" || request.method === "HEAD") &&
      !hasExtension
    ) {
      const indexUrl = new URL("/index.html", url.origin);
      return env.ASSETS.fetch(new Request(indexUrl.toString(), request));
    }

    return res;
  },
};

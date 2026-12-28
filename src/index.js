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

    return env.ASSETS.fetch(request);
  },
};

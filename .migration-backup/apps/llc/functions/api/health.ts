import { json } from "@aps/shared/http";
import type { PagesContext } from "../../server/env.ts";

/** GET /api/health: reports that the functions runtime is up. Add ?verbose=true for the runtime name. */
export async function onRequest({ request }: Pick<PagesContext, "request">): Promise<Response> {
  const verbose = new URL(request.url).searchParams.get("verbose") === "true";
  return json({
    status: "ok",
    platform: "Cloudflare Pages",
    timestamp: new Date().toISOString(),
    ...(verbose ? { runtime: "Cloudflare Workers" } : {}),
  });
}

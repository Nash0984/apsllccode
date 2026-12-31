import { json } from "@aps/shared/http";
import type { PagesContext } from "../../server/env.ts";
import { readToolLinks } from "../../server/toolLinks.ts";

/** GET /api/tool-links: the address of each tool that opens on its own site, from the Pages settings. */
export async function onRequest({ request, env }: { request?: Request; env: PagesContext["env"] }): Promise<Response> {
  if (request && request.method !== "GET" && request.method !== "HEAD") {
    const response = json({ error: "Method not allowed" }, 405);
    response.headers.set("allow", "GET, HEAD, OPTIONS");
    return response;
  }
  const response = json({ links: readToolLinks(env) });
  response.headers.set("cache-control", "public, max-age=60");
  if (request?.method === "HEAD") {
    return new Response(null, { status: response.status, headers: response.headers });
  }
  return response;
}

import { json } from "@aps/shared/http";
import type { PagesContext } from "../../server/env.ts";
import { readToolLinks } from "../../server/toolLinks.ts";

/** GET /api/tool-links: the address of each tool that opens on its own site, from the Pages settings. */
export async function onRequest({ env }: Pick<PagesContext, "env">): Promise<Response> {
  const response = json({ links: readToolLinks(env) });
  response.headers.set("cache-control", "public, max-age=60");
  return response;
}

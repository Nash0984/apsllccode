import { WorkerEntrypoint } from "cloudflare:workers";
import { checkLimit, type Env } from "./limits.ts";

// Each class is one service-binding entrypoint. The Pages site binds them as
// AI_RATE_LIMITER, AI_LIGHTWEIGHT_RATE_LIMITER and AI_EXPENSIVE_RATE_LIMITER,
// so its middleware calls `env.AI_RATE_LIMITER.limit({ key })` unchanged.

export class SharedAiLimit extends WorkerEntrypoint<Env> {
  limit(options: { key: string }) {
    return checkLimit(this.env, "AI_RATE_LIMITER", options);
  }
}

export class LightweightAiLimit extends WorkerEntrypoint<Env> {
  limit(options: { key: string }) {
    return checkLimit(this.env, "AI_LIGHTWEIGHT_RATE_LIMITER", options);
  }
}

export class ExpensiveAiLimit extends WorkerEntrypoint<Env> {
  limit(options: { key: string }) {
    return checkLimit(this.env, "AI_EXPENSIVE_RATE_LIMITER", options);
  }
}

/** No public or HTTP interface: only the service-binding entrypoints above. */
export default {
  fetch(): Response {
    return new Response("Not found", { status: 404 });
  },
};

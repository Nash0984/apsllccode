/** The Cloudflare rate-limit binding, as this Worker uses it. */
export interface RateLimitBinding {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

export interface Env {
  AI_RATE_LIMITER: RateLimitBinding;
  AI_LIGHTWEIGHT_RATE_LIMITER: RateLimitBinding;
  AI_EXPENSIVE_RATE_LIMITER: RateLimitBinding;
}

export type LimitName = keyof Env;

/**
 * Checks one limit for one visitor key and returns only whether the request
 * may go ahead. A missing binding or a bad key throws, so the caller's
 * middleware fails closed and answers 503.
 */
export async function checkLimit(env: Env, name: LimitName, options: unknown): Promise<{ success: boolean }> {
  const key = (options as { key?: unknown } | null)?.key;
  if (typeof key !== "string" || key.length === 0 || key.length > 64) {
    throw new TypeError("A visitor key of 1 to 64 characters is required");
  }
  const binding = env[name];
  if (!binding) throw new Error(`${name} binding is missing`);
  const result = await binding.limit({ key });
  return { success: result.success === true };
}

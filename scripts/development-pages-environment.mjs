/** Allow-list only required runtime and TLS variables; forward no secrets into the local Pages runtime. */
export function pagesEnvironment(env) {
  const result = {};
  for (const key of ["PATH", "HOME", "TMPDIR", "NODE_EXTRA_CA_CERTS", "SSL_CERT_FILE", "SSL_CERT_DIR"]) {
    if (env[key]) result[key] = env[key];
  }
  result.CLOUDFLARE_INCLUDE_PROCESS_ENV = "true";
  result.WRANGLER_SEND_METRICS = "false";
  return result;
}

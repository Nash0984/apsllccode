// Keep Cloudflare Pages Functions behind the portable development gateway.
// This API artifact owns the local backend; production still deploys to Cloudflare.
import "../../scripts/dev-llc.mjs";

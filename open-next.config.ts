// OpenNext adapter config for Cloudflare Workers.
// Docs: https://opennext.js.org/cloudflare
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig({
  // Default (in-worker) incremental cache is fine for this mostly-static +
  // SSR marketing site. Add an R2/KV cache here later if ISR volume grows.
});

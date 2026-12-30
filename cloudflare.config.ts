import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    // Must be the same as the Worker name in the Cloudflare dashboard.
    name: "agentic-cloudflare-full-stack-site-template",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-17",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      // No ID here: the first deploy creates the KV namespace.
      COUNTER: bindings.kv(),
    },
  }),
});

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
      // 10 presses each minute for all users together, counted per Cloudflare location.
      // Workers in the same account that use the same namespace number share the count.
      COUNTER_LIMIT: bindings.rateLimit({
        namespace: "481027",
        simple: { limit: 10, period: 60 },
      }),
    },
  }),
});

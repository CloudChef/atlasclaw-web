import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const lastModifiedByPath = new Map([
  ["/en/", new Date("2026-12-31T00:00:00Z")],
  ["/zh/", new Date("2026-12-31T00:00:00Z")],
  ["/en/architecture/", new Date("2026-12-31T00:00:00Z")],
  ["/zh/architecture/", new Date("2026-12-31T00:00:00Z")],
  ["/en/embedded-agent/", new Date("2026-12-31T00:00:00Z")],
  ["/zh/embedded-agent/", new Date("2026-12-31T00:00:00Z")],
  ["/en/integrations/", new Date("2026-12-31T00:00:00Z")],
  ["/zh/integrations/", new Date("2026-12-31T00:00:00Z")],
  ["/en/releases/", new Date("2027-01-01T00:00:00Z")],
  ["/zh/releases/", new Date("2027-01-01T00:00:00Z")],
  ["/en/docs/", new Date("2026-12-31T00:00:00Z")],
  ["/zh/docs/", new Date("2026-12-31T00:00:00Z")],
  ["/en/docs/getting-started/", new Date("2026-12-31T00:00:00Z")],
  ["/zh/docs/getting-started/", new Date("2026-12-31T00:00:00Z")],
  ["/en/docs/providers/", new Date("2026-12-31T00:00:00Z")],
  ["/zh/docs/providers/", new Date("2026-12-31T00:00:00Z")],
  ["/en/docs/deployment/", new Date("2026-12-31T00:00:00Z")],
  ["/zh/docs/deployment/", new Date("2026-12-31T00:00:00Z")]
]);

export default defineConfig({
  site: "https://atlasclaw.ai",
  output: "static",
  trailingSlash: "always",
  integrations: [
    sitemap({
      filter: (page) => page !== "https://atlasclaw.ai/",
      i18n: {
        defaultLocale: "en",
        locales: {
          en: "en",
          zh: "zh"
        }
      },
      serialize(item) {
        const lastmod = lastModifiedByPath.get(new URL(item.url).pathname);

        return {
          ...item,
          ...(lastmod ? { lastmod } : {})
        };
      }
    })
  ]
});

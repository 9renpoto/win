import { bindings, defineConfig } from "cf/config";

const optionalVars = [
  "ALGOLIA_APP_ID",
  "ALGOLIA_SEARCH_API_KEY",
  "ALGOLIA_INDEX_NAME",
  "GA4_MEASUREMENT_ID",
  "SITE_URL",
] as const;

const env = Object.fromEntries(
  optionalVars.flatMap((name) => {
    const value = process.env[name];
    return value ? [[name, bindings.text(value)]] : [];
  }),
);

export default defineConfig({
  worker: {
    name: "win",
    compatibilityDate: "2026-10-09",
    compatibilityFlags: ["nodejs_compat"],
    ...(Object.keys(env).length > 0 ? { env } : {}),
  },
});

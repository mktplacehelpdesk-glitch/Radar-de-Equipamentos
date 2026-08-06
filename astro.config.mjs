// @ts-check
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";
import sitemap from "@astrojs/sitemap";

// astro.config.mjs is evaluated before Astro's own .env loading, so we read
// env vars ourselves. `process.env` (injected by the real environment / CI /
// Cloudflare Pages build) always takes precedence over a local `.env` file
// loaded via Vite's `loadEnv` — this matters because Cloudflare Pages sets
// build-time environment variables directly on `process.env`, not via a
// `.env` file on disk.
const localEnv = loadEnv(process.env.NODE_ENV ?? "development", process.cwd(), "");
const rawSiteUrl = process.env.SITE_URL_PRODUCAO ?? localEnv.SITE_URL_PRODUCAO ?? "";

/**
 * Validates SITE_URL_PRODUCAO: must be a real, absolute, https URL, not
 * localhost/127.0.0.1. We deliberately never fall back to Cloudflare's own
 * CF_PAGES_URL — preview deployments get a new temporary URL every time, so
 * it can never be a stable canonical.
 */
/**
 * @param {string} value
 * @returns {string | null}
 */
function parseValidSiteUrl(value) {
  if (!value) return null;
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:") return null;
  if (["localhost", "127.0.0.1", "::1"].includes(parsed.hostname)) return null;
  return parsed.origin;
}

// Only `astro build` (a publish build) must fail when the URL is missing —
// `astro dev` and `astro check` need to keep working without it.
const isPublishBuild = process.argv.includes("build");
const validSiteUrl = parseValidSiteUrl(rawSiteUrl);

if (isPublishBuild && !validSiteUrl) {
  throw new Error(
    [
      "",
      "SITE_URL_PRODUCAO ausente ou invalida para `astro build`.",
      `Valor recebido: ${rawSiteUrl ? JSON.stringify(rawSiteUrl) : "(vazio)"}`,
      "",
      "Configure uma URL HTTPS real e estavel (nao localhost, nao CF_PAGES_URL, nao placeholder) antes de publicar:",
      "  - Local: copie .env.example para .env e preencha SITE_URL_PRODUCAO.",
      "  - Cloudflare Pages: Settings -> Environment variables -> SITE_URL_PRODUCAO,",
      "    com o MESMO valor em Production e Preview.",
      "",
    ].join("\n")
  );
}

export default defineConfig({
  site: validSiteUrl ?? undefined,
  output: "static",
  // O sitemap so precisa de `site` para gerar URLs absolutas — so o
  // registramos quando existe uma URL valida (build de publicacao, ou dev
  // local com SITE_URL_PRODUCAO propositalmente preenchido para testar).
  integrations: validSiteUrl ? [sitemap()] : [],
});

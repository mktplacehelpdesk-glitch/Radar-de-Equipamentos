import type { APIRoute } from "astro";

// Gerado no build, não é um arquivo estático em public/, porque precisa da
// URL absoluta do sitemap — derivada só de `site` (SITE_URL_PRODUCAO via
// astro.config.mjs). Sem `site` (dev local), publica sem a linha Sitemap.
export const GET: APIRoute = ({ site }) => {
  const sitemapLine = site ? `Sitemap: ${new URL("sitemap-index.xml", site).toString()}\n` : "";
  const body = `User-agent: *\nAllow: /\n${sitemapLine}`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};

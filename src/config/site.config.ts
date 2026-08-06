// Fonte única de configuração editorial e de CTA. NÃO guarda a URL de
// produção — essa vem de `SITE_URL_PRODUCAO` via `astro.config.mjs` /
// `Astro.site` (ver astro.config.mjs e src/pages/robots.txt.ts).

export const siteConfig = {
  name: "Radar de Equipamentos",
  tagline: "Equipamentos que merecem entrar no seu radar.",

  /** Destino de todos os CTAs que levam ao canal. Fonte única — nunca duplicar o href manualmente. */
  channelUrl: "https://whatsapp.com/channel/0029VbDNmZvLdQeiSuxQa30T",

  cta: {
    primary: "Seguir o Radar no WhatsApp",
    header: "Seguir no WhatsApp",
    secondary: "Ver um exemplo de análise",
    final: "Seguir o Radar no WhatsApp",
  },

  /** Reservado para uso futuro — nenhum valor real ou fictício nesta versão (ver SPEC.md, seção 13). */
  analytics: {
    gaId: "",
    metaPixelId: "",
    plausibleDomain: "",
  },

  /** Reservado para uso futuro — nenhuma URL nesta versão. */
  social: {
    instagram: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;

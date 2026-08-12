// Fonte única de configuração editorial e de CTA. NÃO guarda a URL de
// produção — essa vem de `SITE_URL_PRODUCAO` via `astro.config.mjs` /
// `Astro.site` (ver astro.config.mjs e src/pages/robots.txt.ts).

export const siteConfig = {
  name: "Radar de Equipamentos",
  tagline: "Compra sem surpresa: ofertas de equipamento de obra, com Raio-X antes do link.",

  /** Destino de todos os CTAs que levam ao grupo. Fonte única — nunca duplicar o href manualmente. */
  groupUrl: "https://chat.whatsapp.com/Lu590c6mSRRKq7GGS5yL4a",

  /**
   * Formato real do grupo no WhatsApp — determina qual aviso de privacidade é
   * verdadeiro (ver privacyNotice abaixo). "grupo_comum" = grupo comum
   * tradicional (número visível aos demais participantes). Trocar aqui
   * também troca a microcopy da hero e a resposta do FAQ correspondente.
   */
  groupFormat: "grupo_comum" as "grupo_comum" | "avisos_de_comunidade",

  cta: {
    header: "ENTRAR NO GRUPO",
    hero: "QUERO RECEBER AS OFERTAS",
    /** Aparece logo após a demonstração completa do Raio-X Radar (location "post-demo"). */
    postDemo: "QUERO ENTRAR NO GRUPO GRÁTIS",
    final: "QUERO RECEBER AS OFERTAS NO WHATSAPP",
  },

  analytics: {
    gaId: "",
    /**
     * ID público do Meta Pixel — fonte única (BaseLayout.astro instala o
     * base code e dispara PageView uma vez; src/scripts/analytics.ts usa o
     * mesmo ID indiretamente via window.fbq para o CtaClick). O ID do Pixel
     * é público por natureza (fica visível no código-fonte de qualquer site
     * que o usa), então não há problema em versioná-lo aqui. Ver SPEC.md,
     * seção 13.
     */
    metaPixelId: "1617179779308479",
    plausibleDomain: "",
  },

  /** Reservado para uso futuro — nenhuma URL nesta versão. */
  social: {
    instagram: "",
  },

  /** Identificação do controlador para o aviso de privacidade (src/pages/privacidade.astro) e o banner de consentimento. Fonte única — nenhum dado inventado. */
  privacy: {
    controller: "Besha",
    cnpj: "19.328.547/0001-49",
    contactEmail: "contabilidade@pashmina.com.br",
  },
} as const;

/**
 * Aviso de privacidade correspondente ao formato real do grupo. Nunca usar
 * "anônimo", "número invisível" ou promessa absoluta — ver copy canônica.
 * Exibido perto do primeiro CTA e repetido no FAQ.
 */
export const privacyNotice =
  siteConfig.groupFormat === "grupo_comum"
    ? "Ao entrar em um grupo comum do WhatsApp, seu número pode ficar visível aos demais participantes."
    : "Nos Avisos da Comunidade, seu número fica visível para administradores da comunidade, contatos que já salvaram você e pessoas que já possuem seu número em outras conversas.";

export type SiteConfig = typeof siteConfig;

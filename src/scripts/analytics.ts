/**
 * Mensuração de clique nos CTAs do grupo.
 *
 * IMPORTANTE — o que este evento significa: `CtaClick` mede que o visitante
 * clicou em um CTA e o navegador abriu (ou tentou abrir) o link do grupo no
 * WhatsApp. É um clique de saída para o WhatsApp — NÃO é confirmação de que
 * a pessoa entrou no grupo, nem de que o WhatsApp abriu com sucesso do lado
 * dela (isso acontece fora do nosso controle, em outro app/domínio). Nunca
 * tratar este evento como "entrada confirmada no grupo".
 *
 * Cada clique dispara: (1) sempre, um CustomEvent "CtaClick" real no
 * document — verificável em qualquer devtools, mas é um evento local do
 * navegador, não evidência de que a Meta (ou qualquer plataforma) recebeu
 * o evento; (2) só quando o visitante concedeu consentimento de verdade
 * (`getStoredConsent() === "granted"` — ver src/scripts/consent-storage.ts
 * e ConsentBanner.astro) E `window.fbq` existir, `fbq('trackCustom',
 * 'CtaClick', ...)` — isso sim é a requisição real enviada para a Meta,
 * mas mesmo essa requisição só é "confirmada" depois de aparecer no
 * Gerenciador de Eventos da Meta, não apenas por ter sido emitida pelo
 * navegador. Checar o consentimento aqui (não só `typeof fbq`) garante que,
 * mesmo se o SDK ainda estiver em memória logo após uma revogação, nenhum
 * evento novo é enviado.
 */

import { getStoredConsent } from "./consent-storage";

type CtaLocation = "header" | "hero" | "hero-secondary" | "mobile-sticky" | "post-demo" | "final-cta";

interface CtaClickDetail {
  location: CtaLocation;
  destination: "whatsapp_group";
  page_path: string;
}

interface AnalyticsWindow extends Window {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
  plausible?: (...args: unknown[]) => void;
  umami?: { track?: (...args: unknown[]) => void };
}

export function trackCtaClick(location: CtaLocation): void {
  try {
    const w = window as AnalyticsWindow;
    const detail: CtaClickDetail = {
      location,
      destination: "whatsapp_group",
      page_path: window.location.pathname,
    };

    document.dispatchEvent(new CustomEvent<CtaClickDetail>("CtaClick", { detail }));

    const hasMeasurementConsent = getStoredConsent() === "granted";

    if (typeof w.gtag === "function") {
      w.gtag("event", "CtaClick", detail);
    }
    if (hasMeasurementConsent && typeof w.fbq === "function") {
      w.fbq("trackCustom", "CtaClick", detail);
    }
    if (typeof w.plausible === "function") {
      w.plausible("CtaClick", { props: detail });
    }
    if (w.umami && typeof w.umami.track === "function") {
      w.umami.track("CtaClick", detail);
    }
  } catch {
    // Nunca deve quebrar a navegação do usuário por causa de analytics.
  }
}

/** Um único listener delegado no document — nada duplicado por botão. */
export function initCtaTracking(): void {
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const trigger = target.closest<HTMLElement>("[data-cta-location]");
    if (!trigger) return;
    const location = trigger.dataset.ctaLocation as CtaLocation | undefined;
    if (location) trackCtaClick(location);
  });
}

/**
 * Mensuração de clique nos CTAs do grupo. Dispara sempre um CustomEvent
 * "CtaClick" no document (observável em qualquer devtools, sem depender de
 * nenhuma plataforma) e, quando as respectivas plataformas estiverem
 * presentes em `window`, também repassa para elas. SEM plataforma de
 * analytics instalada por padrão nesta versão — ver SPEC.md, seção 13.
 * No-op seguro: nunca lança erro, mesmo sem window.fbq/gtag/plausible/umami.
 */

type CtaLocation = "header" | "hero" | "hero-secondary" | "mobile-sticky" | "mid-page" | "final-cta";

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

    if (typeof w.gtag === "function") {
      w.gtag("event", "CtaClick", detail);
    }
    if (typeof w.fbq === "function") {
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

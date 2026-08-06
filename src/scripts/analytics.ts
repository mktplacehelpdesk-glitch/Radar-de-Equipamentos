/**
 * Preparação técnica apenas — SEM plataforma de analytics instalada nesta
 * versão, esta função não mede nenhuma conversão real. Ver SPEC.md, seção 13.
 * No-op seguro: nunca lança erro, mesmo sem window.gtag/fbq/plausible/umami.
 */

type CtaLocation = "header" | "hero" | "hero-secondary" | "mobile-sticky" | "final-cta";

interface AnalyticsWindow extends Window {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
  plausible?: (...args: unknown[]) => void;
  umami?: { track?: (...args: unknown[]) => void };
}

export function trackCtaClick(location: CtaLocation): void {
  try {
    const w = window as AnalyticsWindow;

    if (typeof w.gtag === "function") {
      w.gtag("event", "cta_click", { location });
    }
    if (typeof w.fbq === "function") {
      w.fbq("trackCustom", "CtaClick", { location });
    }
    if (typeof w.plausible === "function") {
      w.plausible("CTA Click", { props: { location } });
    }
    if (w.umami && typeof w.umami.track === "function") {
      w.umami.track("cta_click", { location });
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

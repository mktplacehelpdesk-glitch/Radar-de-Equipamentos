/**
 * Mostra a barra de CTA fixa mobile quando o CTA primário da hero sai da
 * viewport, e esconde novamente quando a seção de CTA final entra em cena
 * (SPEC.md, seções 3 e 10). O estado escondido por padrão já está no HTML
 * (inert + aria-hidden + CSS) antes deste script rodar — aqui só
 * sincronizamos os quatro bloqueios juntos ao alternar de estado.
 */
export function initStickyMobileCta(): void {
  const bar = document.getElementById("sticky-mobile-cta");
  const heroCta = document.querySelector<HTMLElement>('[data-cta-location="hero"]');
  const finalCtaSection = document.getElementById("cta-final");

  if (!bar || !heroCta || !finalCtaSection) return;

  function show() {
    bar!.classList.add("is-visible");
    bar!.inert = false;
    bar!.removeAttribute("aria-hidden");
  }

  function hide() {
    bar!.classList.remove("is-visible");
    bar!.inert = true;
    bar!.setAttribute("aria-hidden", "true");
  }

  let heroCtaVisible = true;
  let finalCtaVisible = false;

  function sync() {
    const shouldShow = !heroCtaVisible && !finalCtaVisible;
    if (shouldShow) show();
    else hide();
  }

  const heroObserver = new IntersectionObserver(([entry]) => {
    heroCtaVisible = entry.isIntersecting;
    sync();
  });
  heroObserver.observe(heroCta);

  const finalObserver = new IntersectionObserver(([entry]) => {
    finalCtaVisible = entry.isIntersecting;
    sync();
  });
  finalObserver.observe(finalCtaSection);
}

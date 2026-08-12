import { siteConfig } from "../config/site.config";
import { getStoredConsent, setStoredConsent, type ConsentStatus } from "./consent-storage";
import { loadMetaPixel, revokeMetaPixelConsent } from "./meta-pixel";

const STATUS_LABEL: Record<ConsentStatus | "undecided", string> = {
  granted: "Medição atualmente ativada.",
  denied: "Medição atualmente desativada.",
  undecided: "Você ainda não escolheu.",
};

/**
 * Estado padrão sem escolha: nada carrega, nada dispara (Objetivo 1). Só
 * mostra o banner quando não há escolha salva; em visitas seguintes com
 * escolha já salva, aplica direto (carrega o Pixel se "granted", não faz
 * nada se "denied") e nunca reexibe o banner sozinho — só via
 * "Gerenciar privacidade" no rodapé.
 */
export function initConsentBanner(): void {
  const banner = document.getElementById("consent-banner");
  const statusEl = document.getElementById("consent-status");
  const acceptBtn = document.getElementById("consent-accept");
  const rejectBtn = document.getElementById("consent-reject");
  const closeBtn = document.getElementById("consent-close");
  const manageLink = document.getElementById("manage-privacy-link");

  if (!banner || !statusEl || !acceptBtn || !rejectBtn || !closeBtn) return;

  const pixelId = siteConfig.analytics.metaPixelId;

  function dispatchVisibility(open: boolean) {
    document.dispatchEvent(new CustomEvent("ConsentBannerVisibility", { detail: { open } }));
  }

  function show() {
    banner!.classList.add("is-visible");
    banner!.inert = false;
    banner!.removeAttribute("aria-hidden");
    document.body.classList.add("consent-banner-open");
    dispatchVisibility(true);
  }

  function hide() {
    banner!.classList.remove("is-visible");
    banner!.inert = true;
    banner!.setAttribute("aria-hidden", "true");
    document.body.classList.remove("consent-banner-open");
    dispatchVisibility(false);
  }

  function refreshStatusText() {
    const consent = getStoredConsent();
    statusEl!.textContent = STATUS_LABEL[consent ?? "undecided"];
    statusEl!.hidden = false;
  }

  // Estado inicial, a partir da escolha salva (se houver).
  const initialConsent = getStoredConsent();
  if (initialConsent === "granted" && pixelId) {
    loadMetaPixel(pixelId);
  } else if (initialConsent === null) {
    refreshStatusText();
    show();
  }

  acceptBtn.addEventListener("click", () => {
    setStoredConsent("granted");
    if (pixelId) loadMetaPixel(pixelId);
    refreshStatusText();
    hide();
  });

  rejectBtn.addEventListener("click", () => {
    const wasGranted = getStoredConsent() === "granted";
    setStoredConsent("denied");
    if (wasGranted) revokeMetaPixelConsent();
    refreshStatusText();
    hide();
  });

  // Fechar sem escolher: nada é salvo — o Pixel segue desativado e o
  // banner volta a aparecer na próxima visita/recarregamento.
  closeBtn.addEventListener("click", hide);

  manageLink?.addEventListener("click", (event) => {
    event.preventDefault();
    refreshStatusText();
    show();
  });
}

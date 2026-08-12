/**
 * Estado de consentimento para o Meta Pixel — persistido no navegador
 * (localStorage) para não perguntar de novo em cada página/recarregamento.
 * Sem servidor, sem cookie de terceiro: é só a escolha do próprio visitante,
 * guardada localmente.
 */

export type ConsentStatus = "granted" | "denied";

const STORAGE_KEY = "radar_consent_meta_pixel";

/** `null` = visitante ainda não escolheu (nenhum rastreamento acontece nesse estado). */
export function getStoredConsent(): ConsentStatus | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    // localStorage indisponível (ex.: modo privado restrito) — trata como
    // "sem escolha ainda": o Pixel simplesmente nunca carrega, o que já é o
    // estado seguro por padrão.
    return null;
  }
}

export function setStoredConsent(status: ConsentStatus): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, status);
  } catch {
    // Nunca deve quebrar a navegação por causa de storage indisponível.
  }
  document.dispatchEvent(new CustomEvent<ConsentStatus>("ConsentChange", { detail: status }));
}

/**
 * Carregamento condicional do Meta Pixel — só é chamado depois de
 * "ACEITAR MEDIÇÃO" (ou em visitas seguintes, se essa já era a escolha
 * salva). Nunca é importado/chamado no carregamento da página por conta
 * própria — ver src/scripts/consent-banner.ts.
 */

interface FbqWindow extends Window {
  fbq?: ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string };
  _fbq?: FbqWindow["fbq"];
}

let initialized = false;

/** Instala o SDK oficial do Pixel, inicializa com o ID e dispara PageView — tudo uma única vez. */
export function loadMetaPixel(pixelId: string): void {
  if (initialized) return;
  const w = window as FbqWindow;

  if (!w.fbq) {
    const fbq: NonNullable<FbqWindow["fbq"]> = function (...args: unknown[]) {
      if (fbq.callMethod) {
        fbq.callMethod(...args);
      } else {
        fbq.queue!.push(args);
      }
    };
    w.fbq = fbq;
    if (!w._fbq) w._fbq = fbq;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    const firstScript = document.getElementsByTagName("script")[0];
    firstScript?.parentNode?.insertBefore(script, firstScript);
  }

  initialized = true;
  w.fbq!("init", pixelId);
  w.fbq!("track", "PageView");
}

/**
 * Chamado ao revogar consentimento já concedido nesta sessão (Objetivo 4).
 * `fbq('consent', 'revoke')` é a API oficial da Meta para parar o envio de
 * dados sem precisar remover o script já carregado. `initialized` volta a
 * `false` só para permitir um novo `loadMetaPixel` limpo se o visitante
 * aceitar de novo depois — a chamada de rede real de PageView/eventos
 * segue bloqueada por `analytics.ts`, que verifica o consentimento salvo
 * antes de qualquer `fbq('trackCustom', ...)`.
 */
export function revokeMetaPixelConsent(): void {
  const w = window as FbqWindow;
  if (typeof w.fbq === "function") {
    w.fbq("consent", "revoke");
  }
  initialized = false;
}

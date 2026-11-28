// Google Analytics 4 (gtag.js). Same setup as masterclass.metcare.fr:
// config with send_page_view: false, page_view sent manually per route.
// Never send personal data (email, phone, names) to GA.

/** Measurement ID: VITE_GA_MEASUREMENT_ID overrides the built-in default. */
export const GA_MEASUREMENT_ID =
  ((import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) ?? "").trim() || "G-D42X6HTK9K";

type GtagParams = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function loadGa() {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined" || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the Arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, { send_page_view: false });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

/** Send a GA4 event. Safe anywhere; a no-op on the server or without an ID. */
export function gaEvent(name: string, params: GtagParams = {}) {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined") return;
  try {
    loadGa();
    window.gtag?.("event", name, params);
  } catch {
    // Tracking must never break the page.
  }
}

export function gaPageView() {
  if (typeof window === "undefined") return;
  gaEvent("page_view", {
    page_location: window.location.href,
    page_path: window.location.pathname,
    page_title: document.title,
  });
}

/** Fire an event at most once per browser session (sessionStorage guard). */
export function gaEventOnce(key: string, name: string, params: GtagParams = {}) {
  if (typeof window === "undefined") return;
  try {
    const storageKey = `ga_once_${key}`;
    if (sessionStorage.getItem(storageKey)) return;
    sessionStorage.setItem(storageKey, "1");
  } catch {
    // Storage unavailable: fall through and send anyway.
  }
  gaEvent(name, params);
}

let lastGaPath: string | null = null;

/** Load gtag and send the first page_view. Call once, before the app renders. */
export function initGa() {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined" || lastGaPath !== null) return;
  loadGa();
  lastGaPath = window.location.pathname;
  gaPageView();
}

/** Client-side route change. Redirects only update the path, as for the Pixel. */
export function gaRouteChange(pathname: string, isRedirect: boolean) {
  if (lastGaPath === null || pathname === lastGaPath) return;
  lastGaPath = pathname;
  if (!isRedirect) gaPageView();
}

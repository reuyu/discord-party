// client/src/utils/analytics.ts
// Safe GA4 custom event wrapper (no-op if gtag is unavailable or blocked)

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

export function trackEvent(eventName: string, params?: Record<string, string | number | boolean>) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', eventName, params || {});
    }
  } catch {
    // Analytics must never interrupt gameplay
  }
}

export function trackPageView(path: string, title?: string) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: path,
        page_title: title || document.title
      });
    }
  } catch {
    // Ignore errors
  }
}

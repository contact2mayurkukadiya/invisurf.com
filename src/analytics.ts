/// <reference types="vite/client" />

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
const GTM_ID = 'GTM-NZX3G886';

let initialized = false;
let currentPagePath = '/';
let pageEnterTimestamp = 0;
const firedScrollDepths = new Set<number>();

const SCROLL_MILESTONES = [25, 50, 75, 90, 100];

const LOCALHOST_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]', '0.0.0.0']);

function isLocalhost(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname.toLowerCase();
  return LOCALHOST_HOSTS.has(host) || host.endsWith('.localhost');
}

export function isAnalyticsEnabled(): boolean {
  return (
    typeof window !== 'undefined' &&
    !isLocalhost() &&
    (Boolean(GTM_ID) || Boolean(MEASUREMENT_ID))
  );
}

/**
 * Wires up delegated micro-interaction tracking to window.dataLayer / window.gtag.
 * GTM (GTM-NZX3G886) is loaded in index.html; if VITE_GA_MEASUREMENT_ID is also set,
 * gtag('config', ...) forwards directly to GA4 without loading duplicate scripts.
 */
export function initAnalytics(): () => void {
  if (!isAnalyticsEnabled() || initialized) {
    return () => {};
  }

  initialized = true;
  currentPagePath = window.location.pathname || '/';
  pageEnterTimestamp = Date.now();

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer!.push(args);
    };
  }

  if (MEASUREMENT_ID) {
    window.gtag('config', MEASUREMENT_ID, {
      send_page_view: false, // Managed manually for SPA route changes
      anonymize_ip: true,
    });
  }

  // Track initial page view
  trackPageView(currentPagePath);

  // Delegated click tracking for every link and button across the site
  const handleClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;

    const anchor = target.closest('a');
    if (anchor) {
      const href = anchor.getAttribute('href') || '';
      const label = (anchor.getAttribute('aria-label') || anchor.textContent || '')
        .trim()
        .replace(/\s+/g, ' ')
        .slice(0, 80);

      trackEvent('link_click', {
        link_text: label || 'unnamed_link',
        link_url: href,
        page_path: window.location.pathname,
        is_outbound: /^https?:\/\//.test(href) && !href.includes(window.location.hostname),
      });
      return;
    }

    const button = target.closest('button');
    if (button) {
      const label = (button.getAttribute('aria-label') || button.textContent || '')
        .trim()
        .replace(/\s+/g, ' ')
        .slice(0, 80);

      trackEvent('button_click', {
        button_text: label || 'unnamed_button',
        button_id: button.id || undefined,
        page_path: window.location.pathname,
      });
    }
  };

  // Scroll depth milestone tracking (25%, 50%, 75%, 90%, 100%)
  const handleScroll = () => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollHeight <= 0) return;

    const percent = Math.min(100, Math.round((window.scrollY / scrollHeight) * 100));
    for (const milestone of SCROLL_MILESTONES) {
      if (percent >= milestone && !firedScrollDepths.has(milestone)) {
        firedScrollDepths.add(milestone);
        trackEvent('scroll_depth', {
          percent_scrolled: milestone,
          page_path: currentPagePath,
        });
      }
    }
  };

  // Track time spent on page when user leaves/switches tab
  const handleVisibilityChange = () => {
    if (document.visibilityState === 'hidden') {
      flushEngagementEvent();
    } else {
      pageEnterTimestamp = Date.now();
    }
  };

  document.addEventListener('click', handleClick, { passive: true, capture: true });
  window.addEventListener('scroll', handleScroll, { passive: true });
  document.addEventListener('visibilitychange', handleVisibilityChange);

  return () => {
    document.removeEventListener('click', handleClick, true);
    window.removeEventListener('scroll', handleScroll);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
  };
}

function flushEngagementEvent() {
  if (!pageEnterTimestamp) return;
  const elapsedSeconds = Math.round((Date.now() - pageEnterTimestamp) / 1000);
  if (elapsedSeconds >= 2) {
    trackEvent('page_engagement', {
      page_path: currentPagePath,
      engagement_seconds: elapsedSeconds,
    });
  }
}

export function trackPageView(path: string, title?: string) {
  if (!isAnalyticsEnabled()) return;

  if (path !== currentPagePath) {
    flushEngagementEvent();
    currentPagePath = path;
    pageEnterTimestamp = Date.now();
    firedScrollDepths.clear();
  }

  trackEvent('page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: title || document.title,
  });
}

export function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (!isAnalyticsEnabled()) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...params });
  if (MEASUREMENT_ID && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

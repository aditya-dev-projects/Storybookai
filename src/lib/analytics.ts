/**
 * ebnbuild Analytics Event Tracker
 */
export function trackEvent(eventName: string, payload: Record<string, any> = {}) {
  const timestamp = new Date().toISOString();
  console.log(`[ebnbuild Analytics] 📊 Event: ${eventName}`, {
    timestamp,
    ...payload,
  });

  // Future integration hook for Google Analytics / PostHog / Mixpanel
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, payload);
  }
}

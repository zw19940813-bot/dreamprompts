export function trackEvent(name: string, parameters: Record<string, string | number> = {}) {
  const analytics = window as Window & { gtag?: (...args: unknown[]) => void }
  analytics.gtag?.('event', name, parameters)
}

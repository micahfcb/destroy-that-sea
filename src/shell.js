// App plumbing shared by every screen.

/** The build id that vite.config.ts writes into index.html. */
export function buildId() {
  return document.querySelector('meta[name="build"]')?.content ?? 'dev';
}

/** Asks the browser to keep this site's storage. Home Screen apps usually get it. */
export function askToKeepStorage() {
  try { void navigator.storage?.persist?.()?.catch(() => {}); } catch { /* not supported */ }
}

/** True when the user asked the system for less motion. */
export function prefersReducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

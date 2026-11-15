// After a new deploy, a page that was loaded (or cached) earlier can ask for
// JavaScript chunks that no longer exist. That throws a ChunkLoadError and,
// without a boundary, Next.js replaces the whole page with "Application error:
// a client-side exception has occurred" — which is what Google indexed as the
// homepage description. Reloading once fetches the current HTML and chunks.

const RELOAD_KEY = 'kc-stale-deploy-reload'

export function isStaleDeployError(error: unknown): boolean {
  if (!(error instanceof Error)) return false
  const text = `${error.name} ${error.message}`
  return /ChunkLoadError|Loading chunk [\w-]+ failed|Loading CSS chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(
    text,
  )
}

// Reloads at most once per tab session, so a genuinely broken deploy can't
// trap the visitor in a reload loop. Returns true when a reload was started.
export function reloadOnceForStaleDeploy(error: unknown): boolean {
  if (typeof window === 'undefined' || !isStaleDeployError(error)) return false
  try {
    if (window.sessionStorage.getItem(RELOAD_KEY)) return false
    window.sessionStorage.setItem(RELOAD_KEY, '1')
  } catch {
    // Without storage we can't guard against a loop, so don't reload.
    return false
  }
  window.location.reload()
  return true
}

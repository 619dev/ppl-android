import { readMedia, storeMedia } from './mediaStorage'
import { normalizeFileUrl } from '../api/http'

export const MEDIA_CACHE_NAME = 'paperphone-media-v3'
type Transfer = { task: Promise<Blob>; controller: AbortController; readers: number }
const pending = new Map<string, Transfer>()

async function subscribe(id: string, transfer: Transfer, signal?: AbortSignal) {
  transfer.readers++
  const release = () => {
    if (--transfer.readers === 0 && pending.get(id) === transfer) {
      pending.delete(id)
      transfer.controller.abort()
    }
  }
  signal?.addEventListener('abort', release, { once: true })
  try {
    return await transfer.task
  } finally {
    signal?.removeEventListener('abort', release)
    if (!signal?.aborted) release()
  }
}

export function mediaCacheAccount(): string {
  try {
    return JSON.parse(localStorage.getItem('user') || 'null')?.id || 'anonymous'
  } catch {
    return 'anonymous'
  }
}

/** Cache original bytes, including encrypted attachments, never decrypted chat data. */
export async function cachedMediaBlob(raw: string, download?: (signal: AbortSignal) => Promise<Blob>, signal?: AbortSignal): Promise<Blob> {
  if (signal?.aborted) throw new DOMException("Cancelled", "AbortError")
  const url = new URL(normalizeFileUrl(raw), window.location.href || window.location.origin)
  url.hash = ''
  const account = mediaCacheAccount()
  const token = localStorage.getItem('token')
  const serverUrl = localStorage.getItem('serverUrl') || import.meta.env.VITE_API_URL || window.location.origin
  const key = new Request(`${url.href}${url.search ? '&' : '?'}__pp_account=${encodeURIComponent(account)}`)
  const id = key.url
  const existing = pending.get(id)
  if (existing) return subscribe(id, existing, signal)
  const controller = new AbortController()
  const task = (async () => {
    let cache: Cache | undefined
    try { cache = await caches.open(MEDIA_CACHE_NAME) } catch { /* Storage unavailable. */ }
    let cached: Response | undefined
    try { cached = await cache?.match(key) } catch { /* Storage disabled. */ }
    if (cached) return cached.blob()
    const stored = await readMedia(id).catch(() => undefined)
    if (stored) return stored
    const fetchBlob = async () => {
      if (mediaCacheAccount() !== account) throw new Error('Media account changed')
      if (download) return download(controller.signal)
      const base = new URL(serverUrl, window.location.href || window.location.origin)
      const response = await fetch(url.href, {
        signal: controller.signal,
        headers: url.origin === base.origin && url.pathname.startsWith('/api/files/') && token
          ? { Authorization: `Bearer ${token}` } : undefined,
      })
      if (!response.ok) throw new Error(`Media download failed: ${response.status}`)
      return response.blob()
    }
    const blob = await fetchBlob()
    if (cache) {
      try {
        await cache.put(key, new Response(blob))
        return blob
      } catch { /* Try IndexedDB below. */ }
    }
    await storeMedia({ id, blob }).catch(() => { /* Storage failure must not prevent display. */ })
    return blob
  })()
  const transfer = { task, controller, readers: 0 }
  pending.set(id, transfer)
  return subscribe(id, transfer, signal)
}

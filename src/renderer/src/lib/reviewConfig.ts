import type { ReviewConfig } from '../../../shared/types'
import { getReviewConfig, updateReviewConfig } from '../services/api'

const CONFIG_EVENT = 'fleurir:review-config-changed'

let snapshot: ReviewConfig | null = null
let loaded = false
let inFlight: Promise<void> | null = null

function notifyConfigChanged(): void {
  window.dispatchEvent(new Event(CONFIG_EVENT))
}

export function getReviewConfigSnapshot(): ReviewConfig | null {
  return snapshot
}

export function subscribeReviewConfig(listener: () => void): () => void {
  window.addEventListener(CONFIG_EVENT, listener)
  void loadReviewConfig()
  return () => {
    window.removeEventListener(CONFIG_EVENT, listener)
  }
}

export function loadReviewConfig(force = false): Promise<void> {
  if (inFlight) return inFlight
  if (loaded && !force) return Promise.resolve()

  const promise = getReviewConfig()
    .then((config) => {
      snapshot = config
      loaded = true
      notifyConfigChanged()
    })
    .catch((error) => {
      console.error('Error loading review config', error)
    })
    .finally(() => {
      inFlight = null
    })

  inFlight = promise

  return inFlight
}

export async function patchReviewConfig(patch: Partial<ReviewConfig>): Promise<void> {
  const updated = await updateReviewConfig(patch)
  snapshot = updated
  loaded = true
  notifyConfigChanged()
}

export async function toggleUseList(): Promise<void> {
  const current = snapshot ?? (await getReviewConfig())
  await patchReviewConfig({ useList: !current.useList })
}

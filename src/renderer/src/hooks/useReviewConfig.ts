import { useSyncExternalStore } from 'react'
import type { ReviewConfig } from '../../../shared/types'
import { getReviewConfigSnapshot, subscribeReviewConfig } from '@renderer/lib/reviewConfig'

export function useReviewConfig(): ReviewConfig | null {
  return useSyncExternalStore(subscribeReviewConfig, getReviewConfigSnapshot, () => null)
}

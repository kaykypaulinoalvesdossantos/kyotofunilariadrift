'use client'

import { useSyncExternalStore } from 'react'

export type MotionPreference = 'system' | 'full' | 'reduced'

export const motionPreferenceStorageKey = 'kyoto-motion-preference'
export const motionPreferenceEvent = 'kyoto:motion-preference'
const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

function resolveEffectivePreference(preference: MotionPreference) {
  if (preference === 'full') return 'full'
  if (preference === 'reduced') return 'reduced'
  return window.matchMedia(reducedMotionQuery).matches ? 'reduced' : 'full'
}

function readPreference(): MotionPreference {
  const preference = document.documentElement.dataset.motionPreference
  return preference === 'full' || preference === 'reduced'
    ? preference
    : 'system'
}

function syncDocumentPreference(preference = readPreference()) {
  document.documentElement.dataset.motionPreference = preference
  document.documentElement.dataset.motion =
    resolveEffectivePreference(preference)
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery)
  const handleChange = () => {
    if (readPreference() === 'system') syncDocumentPreference('system')
    onChange()
  }

  window.addEventListener(motionPreferenceEvent, handleChange)
  media.addEventListener('change', handleChange)
  return () => {
    window.removeEventListener(motionPreferenceEvent, handleChange)
    media.removeEventListener('change', handleChange)
  }
}

function getSnapshot() {
  return document.documentElement.dataset.motion === 'reduced'
}

export function useReducedMotionPreference() {
  return useSyncExternalStore(subscribe, getSnapshot, () => true)
}

export function setMotionPreference(preference: MotionPreference) {
  document.documentElement.dataset.motionPreference = preference
  syncDocumentPreference(preference)

  try {
    if (preference === 'system') {
      window.localStorage.removeItem(motionPreferenceStorageKey)
    } else {
      window.localStorage.setItem(motionPreferenceStorageKey, preference)
    }
  } catch {
    // The preference still works for the current page when storage is blocked.
  }

  window.dispatchEvent(new Event(motionPreferenceEvent))
}

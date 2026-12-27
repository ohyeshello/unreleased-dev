import { create } from 'zustand'
import { APP_VERSION } from './appVersion'

// "What's new" notes for each app version: the update page lists these the
// first time the app opens on that version. When you ship a new version, add
// an entry here with what changed.
export const WHATS_NEW: Record<string, string[]> = {
  '2.7.9': ['test'],
}

// The last version whose update page was closed on this device.
const SEEN_KEY = 'unreleased:whatsNewSeen'

export function whatsNewNotes(version: string = APP_VERSION): string[] {
  return WHATS_NEW[version] ?? []
}

function readSeen(): string {
  try {
    return localStorage.getItem(SEEN_KEY) || ''
  } catch {
    return ''
  }
}

/** True after this version's update page was closed once on this device. */
export function whatsNewDismissed(version: string = APP_VERSION): boolean {
  return readSeen() === version
}

export function markWhatsNewSeen(version: string = APP_VERSION): void {
  try {
    localStorage.setItem(SEEN_KEY, version)
  } catch {
    // storage blocked: the page simply shows again next launch
  }
}

/** True the first time the app runs a version that has notes. */
export function shouldAutoShowWhatsNew(): boolean {
  return whatsNewNotes().length > 0 && !whatsNewDismissed()
}

// Manual open, from Settings -> About -> What's new.
interface WhatsNewState {
  open: boolean
  openWhatsNew: () => void
  closeWhatsNew: () => void
}

export const useWhatsNewStore = create<WhatsNewState>((set) => ({
  open: false,
  openWhatsNew: () => set({ open: true }),
  closeWhatsNew: () => set({ open: false }),
}))

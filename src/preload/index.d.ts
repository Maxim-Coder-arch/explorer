import type { ElectronAPI } from '@electron-toolkit/preload'
import type { KodaApi } from '../shared/contracts'

declare global {
  interface Window {
    electron: ElectronAPI
    koda: KodaApi
  }
}

export {}

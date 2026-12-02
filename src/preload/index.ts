import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'
import type { ExplorerApi, KodaApi, WindowApi } from '../shared/contracts'

const explorerApi: ExplorerApi = {
  getSystemInfo: () => ipcRenderer.invoke('explorer:system-info'),
  readDirectory: (targetPath) => ipcRenderer.invoke('explorer:read-directory', targetPath),
  openPath: (targetPath) => ipcRenderer.invoke('explorer:open-path', targetPath),
  revealPath: (targetPath) => ipcRenderer.invoke('explorer:reveal-path', targetPath)
}

const windowApi: WindowApi = {
  minimize: () => ipcRenderer.invoke('window:minimize'),
  toggleMaximize: () => ipcRenderer.invoke('window:toggle-maximize'),
  close: () => ipcRenderer.invoke('window:close'),
  isMaximized: () => ipcRenderer.invoke('window:is-maximized'),
  onMaximizedChange: (callback) => {
    const listener = (_event: Electron.IpcRendererEvent, isMaximized: boolean): void => {
      callback(isMaximized)
    }

    ipcRenderer.on('window:maximized-changed', listener)

    return () => {
      ipcRenderer.removeListener('window:maximized-changed', listener)
    }
  }
}

const kodaApi: KodaApi = {
  explorer: explorerApi,
  window: windowApi
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('koda', kodaApi)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.koda = kodaApi
}

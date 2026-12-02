import { BrowserWindow, ipcMain } from 'electron'
import type { IpcMainInvokeEvent } from 'electron'

function resolveWindow(event: IpcMainInvokeEvent): BrowserWindow | null {
  return BrowserWindow.fromWebContents(event.sender)
}

function handleMinimize(event: IpcMainInvokeEvent): void {
  resolveWindow(event)?.minimize()
}

function handleToggleMaximize(event: IpcMainInvokeEvent): boolean {
  const targetWindow = resolveWindow(event)

  if (!targetWindow) {
    return false
  }

  if (targetWindow.isMaximized()) {
    targetWindow.unmaximize()
  } else {
    targetWindow.maximize()
  }

  return targetWindow.isMaximized()
}

function handleClose(event: IpcMainInvokeEvent): void {
  resolveWindow(event)?.close()
}

function handleIsMaximized(event: IpcMainInvokeEvent): boolean {
  return resolveWindow(event)?.isMaximized() ?? false
}

export function registerWindowIpc(): void {
  ipcMain.handle('window:minimize', handleMinimize)
  ipcMain.handle('window:toggle-maximize', handleToggleMaximize)
  ipcMain.handle('window:close', handleClose)
  ipcMain.handle('window:is-maximized', handleIsMaximized)
}

import { ipcMain, shell } from 'electron'
import type { IpcMainInvokeEvent } from 'electron'
import type { DirectoryListing, OpenPathResult, SystemInfo } from '../../shared/contracts'
import { readDirectory } from '../lib/directory'
import { getSystemInfo } from '../lib/system'

function assertValidPath(targetPath: unknown): string {
  if (typeof targetPath !== 'string' || targetPath.trim().length === 0) {
    throw new Error('Некорректный путь к файлу')
  }

  return targetPath
}

async function handleSystemInfo(): Promise<SystemInfo> {
  return getSystemInfo()
}

async function handleReadDirectory(
  _event: IpcMainInvokeEvent,
  targetPath: unknown
): Promise<DirectoryListing> {
  const safePath = assertValidPath(targetPath)
  return readDirectory(safePath)
}

async function handleOpenPath(
  _event: IpcMainInvokeEvent,
  targetPath: unknown
): Promise<OpenPathResult> {
  const safePath = assertValidPath(targetPath)
  const openError = await shell.openPath(safePath)

  if (openError.length > 0) {
    return { ok: false, error: openError }
  }

  return { ok: true }
}

async function handleRevealPath(_event: IpcMainInvokeEvent, targetPath: unknown): Promise<void> {
  const safePath = assertValidPath(targetPath)
  shell.showItemInFolder(safePath)
}

export function registerExplorerIpc(): void {
  ipcMain.handle('explorer:system-info', handleSystemInfo)
  ipcMain.handle('explorer:read-directory', handleReadDirectory)
  ipcMain.handle('explorer:open-path', handleOpenPath)
  ipcMain.handle('explorer:reveal-path', handleRevealPath)
}

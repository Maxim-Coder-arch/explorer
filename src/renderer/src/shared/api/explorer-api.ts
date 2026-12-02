import type { DirectoryListing, OpenPathResult, SystemInfo } from '@shared/contracts'

export const explorerApi = {
  getSystemInfo: (): Promise<SystemInfo> => window.koda.explorer.getSystemInfo(),
  readDirectory: (targetPath: string): Promise<DirectoryListing> =>
    window.koda.explorer.readDirectory(targetPath),
  openPath: (targetPath: string): Promise<OpenPathResult> =>
    window.koda.explorer.openPath(targetPath),
  revealPath: (targetPath: string): Promise<void> => window.koda.explorer.revealPath(targetPath)
}

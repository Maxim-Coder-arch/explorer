export type EntryKind = 'directory' | 'file'

export interface FileEntry {
  name: string
  path: string
  kind: EntryKind
  size: number
  modifiedAt: number
  extension: string
}

export interface PathSegment {
  name: string
  path: string
}

export interface DirectoryListing {
  path: string
  parentPath: string | null
  segments: PathSegment[]
  entries: FileEntry[]
}

export type QuickAccessIcon =
  'home' | 'desktop' | 'documents' | 'downloads' | 'pictures' | 'music' | 'videos'

export interface QuickAccessItem {
  id: string
  label: string
  path: string
  icon: QuickAccessIcon
}

export interface DriveItem {
  id: string
  label: string
  path: string
}

export interface SystemInfo {
  platform: string
  homePath: string
  quickAccess: QuickAccessItem[]
  drives: DriveItem[]
}

export interface OpenPathResult {
  ok: boolean
  error?: string
}

export interface ExplorerApi {
  getSystemInfo: () => Promise<SystemInfo>
  readDirectory: (targetPath: string) => Promise<DirectoryListing>
  openPath: (targetPath: string) => Promise<OpenPathResult>
  revealPath: (targetPath: string) => Promise<void>
}

export interface WindowApi {
  minimize: () => Promise<void>
  toggleMaximize: () => Promise<boolean>
  close: () => Promise<void>
  isMaximized: () => Promise<boolean>
  onMaximizedChange: (callback: (isMaximized: boolean) => void) => () => void
}

export interface KodaApi {
  explorer: ExplorerApi
  window: WindowApi
}

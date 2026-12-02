import { createContext } from 'react'
import type { DirectoryListing, FileEntry, SystemInfo } from '@shared/contracts'

export type ExplorerStatus = 'initializing' | 'ready' | 'error'
export type ViewMode = 'grid' | 'list'
export type SortKey = 'name' | 'modified' | 'size'
export type SortDirection = 'asc' | 'desc'

export interface SortState {
  key: SortKey
  direction: SortDirection
}

export interface NavigationOptions {
  history?: 'push' | 'replace'
}

export interface ExplorerContextValue {
  systemInfo: SystemInfo | null
  currentPath: string
  listing: DirectoryListing | null
  status: ExplorerStatus
  isLoading: boolean
  errorMessage: string | null
  canGoBack: boolean
  canGoForward: boolean
  canGoUp: boolean
  selectedEntry: FileEntry | null
  searchQuery: string
  viewMode: ViewMode
  sortState: SortState
  visibleEntries: FileEntry[]
  folderCount: number
  fileCount: number
  notice: string | null
  navigateTo: (targetPath: string, options?: NavigationOptions) => Promise<void>
  goBack: () => void
  goForward: () => void
  goUp: () => void
  refresh: () => void
  selectEntry: (entry: FileEntry | null) => void
  setSearchQuery: (query: string) => void
  setViewMode: (mode: ViewMode) => void
  setSortState: (state: SortState) => void
  openEntry: (entry: FileEntry) => Promise<void>
  revealEntry: (entry: FileEntry) => Promise<void>
  copyEntryPath: (entry: FileEntry) => Promise<void>
  showNotice: (message: string) => void
}

export const ExplorerContext = createContext<ExplorerContextValue | null>(null)

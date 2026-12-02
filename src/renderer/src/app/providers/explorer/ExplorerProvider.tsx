import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { PropsWithChildren } from 'react'
import type { DirectoryListing, FileEntry, SystemInfo } from '@shared/contracts'
import { explorerApi } from '@renderer/shared/api/explorer-api'
import { ExplorerContext } from '@renderer/app/providers/explorer/explorer-context'
import type {
  ExplorerStatus,
  NavigationOptions,
  SortState,
  ViewMode
} from '@renderer/app/providers/explorer/explorer-context'

const LAST_PATH_STORAGE_KEY = 'liquid-explorer:last-path'
const VIEW_MODE_STORAGE_KEY = 'liquid-explorer:view-mode'
const SORT_STATE_STORAGE_KEY = 'liquid-explorer:sort-state'
const NOTICE_DURATION = 3200

interface NavigationHistory {
  entries: string[]
  index: number
}

const INITIAL_HISTORY: NavigationHistory = {
  entries: [],
  index: -1
}

function readStoredViewMode(): ViewMode {
  const storedViewMode = window.localStorage.getItem(VIEW_MODE_STORAGE_KEY)
  return storedViewMode === 'list' ? 'list' : 'grid'
}

function readStoredSortState(): SortState {
  const storedSortState = window.localStorage.getItem(SORT_STATE_STORAGE_KEY)

  if (!storedSortState) {
    return { key: 'name', direction: 'asc' }
  }

  try {
    const parsedState = JSON.parse(storedSortState) as Partial<SortState>
    const isKnownKey =
      parsedState.key === 'name' || parsedState.key === 'modified' || parsedState.key === 'size'
    const isKnownDirection = parsedState.direction === 'asc' || parsedState.direction === 'desc'

    if (!isKnownKey || !isKnownDirection) {
      return { key: 'name', direction: 'asc' }
    }

    return {
      key: parsedState.key as SortState['key'],
      direction: parsedState.direction as SortState['direction']
    }
  } catch {
    return { key: 'name', direction: 'asc' }
  }
}

function describeError(error: unknown): string {
  const rawMessage = error instanceof Error ? error.message : String(error)

  if (rawMessage.includes('ENOENT')) {
    return 'Папка не найдена или была перемещена.'
  }

  if (rawMessage.includes('EACCES') || rawMessage.includes('EPERM')) {
    return 'Нет доступа к этой папке.'
  }

  if (rawMessage.includes('ENOTDIR')) {
    return 'Выбранный путь не является папкой.'
  }

  return 'Проверьте путь и попробуйте снова.'
}

function compareEntries(
  firstEntry: FileEntry,
  secondEntry: FileEntry,
  sortState: SortState
): number {
  if (firstEntry.kind !== secondEntry.kind) {
    return firstEntry.kind === 'directory' ? -1 : 1
  }

  const directionMultiplier = sortState.direction === 'asc' ? 1 : -1

  if (sortState.key === 'modified') {
    return (firstEntry.modifiedAt - secondEntry.modifiedAt) * directionMultiplier
  }

  if (sortState.key === 'size') {
    return (firstEntry.size - secondEntry.size) * directionMultiplier
  }

  return (
    firstEntry.name.localeCompare(secondEntry.name, 'ru', {
      numeric: true,
      sensitivity: 'base'
    }) * directionMultiplier
  )
}

export function ExplorerProvider({ children }: PropsWithChildren): React.JSX.Element {
  const [systemInfo, setSystemInfo] = useState<SystemInfo | null>(null)
  const [listing, setListing] = useState<DirectoryListing | null>(null)
  const [currentPath, setCurrentPath] = useState('')
  const [status, setStatus] = useState<ExplorerStatus>('initializing')
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [navigationHistory, setNavigationHistory] = useState<NavigationHistory>(INITIAL_HISTORY)
  const [selectedPath, setSelectedPath] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewModeState] = useState<ViewMode>(readStoredViewMode)
  const [sortState, setSortStateValue] = useState<SortState>(readStoredSortState)
  const [notice, setNotice] = useState<string | null>(null)

  const requestSequence = useRef(0)
  const noticeTimer = useRef<number | null>(null)

  const showNotice = useCallback((message: string) => {
    setNotice(message)

    if (noticeTimer.current) {
      window.clearTimeout(noticeTimer.current)
    }

    noticeTimer.current = window.setTimeout(() => {
      setNotice(null)
    }, NOTICE_DURATION)
  }, [])

  useEffect(() => {
    return () => {
      if (noticeTimer.current) {
        window.clearTimeout(noticeTimer.current)
      }
    }
  }, [])

  const loadDirectory = useCallback(
    async (targetPath: string): Promise<DirectoryListing | null> => {
      const requestId = requestSequence.current + 1
      requestSequence.current = requestId

      setIsLoading(true)
      setErrorMessage(null)

      try {
        const nextListing = await explorerApi.readDirectory(targetPath)

        if (requestSequence.current !== requestId) {
          return null
        }

        setListing(nextListing)
        setCurrentPath(nextListing.path)
        setSelectedPath(null)
        setStatus('ready')
        window.localStorage.setItem(LAST_PATH_STORAGE_KEY, nextListing.path)

        return nextListing
      } catch (error) {
        if (requestSequence.current !== requestId) {
          return null
        }

        setStatus('error')
        setErrorMessage(describeError(error))

        return null
      } finally {
        if (requestSequence.current === requestId) {
          setIsLoading(false)
        }
      }
    },
    []
  )

  useEffect(() => {
    let isCancelled = false

    const initialize = async (): Promise<void> => {
      try {
        const nextSystemInfo = await explorerApi.getSystemInfo()

        if (isCancelled) {
          return
        }

        setSystemInfo(nextSystemInfo)

        const storedPath = window.localStorage.getItem(LAST_PATH_STORAGE_KEY)
        const initialPath =
          storedPath && storedPath.length > 0 ? storedPath : nextSystemInfo.homePath
        let initialListing = await loadDirectory(initialPath)

        if (!initialListing && initialPath !== nextSystemInfo.homePath) {
          initialListing = await loadDirectory(nextSystemInfo.homePath)
        }

        if (!isCancelled && initialListing) {
          setNavigationHistory({ entries: [initialListing.path], index: 0 })
        }
      } catch (error) {
        if (!isCancelled) {
          setStatus('error')
          setErrorMessage(describeError(error))
          setIsLoading(false)
        }
      }
    }

    void initialize()

    return () => {
      isCancelled = true
    }
  }, [loadDirectory])

  const navigateTo = useCallback(
    async (targetPath: string, options?: NavigationOptions): Promise<void> => {
      const nextListing = await loadDirectory(targetPath)

      if (!nextListing) {
        return
      }

      const historyMode = options?.history ?? 'push'

      setNavigationHistory((currentHistory) => {
        if (historyMode === 'replace' || currentHistory.index === -1) {
          return { entries: [nextListing.path], index: 0 }
        }

        const keptEntries = currentHistory.entries.slice(0, currentHistory.index + 1)
        const lastKeptEntry = keptEntries[keptEntries.length - 1]

        if (lastKeptEntry === nextListing.path) {
          return currentHistory
        }

        return {
          entries: [...keptEntries, nextListing.path],
          index: keptEntries.length
        }
      })
    },
    [loadDirectory]
  )

  const goBack = useCallback((): void => {
    if (navigationHistory.index <= 0) {
      return
    }

    const targetIndex = navigationHistory.index - 1
    const targetPath = navigationHistory.entries[targetIndex]

    void loadDirectory(targetPath).then((nextListing) => {
      if (!nextListing) {
        return
      }

      setNavigationHistory((currentHistory) => ({
        ...currentHistory,
        index: targetIndex
      }))
    })
  }, [navigationHistory, loadDirectory])

  const goForward = useCallback((): void => {
    if (navigationHistory.index >= navigationHistory.entries.length - 1) {
      return
    }

    const targetIndex = navigationHistory.index + 1
    const targetPath = navigationHistory.entries[targetIndex]

    void loadDirectory(targetPath).then((nextListing) => {
      if (!nextListing) {
        return
      }

      setNavigationHistory((currentHistory) => ({
        ...currentHistory,
        index: targetIndex
      }))
    })
  }, [navigationHistory, loadDirectory])

  const goUp = useCallback((): void => {
    const parentPath = listing?.parentPath

    if (!parentPath) {
      return
    }

    void navigateTo(parentPath)
  }, [listing, navigateTo])

  const refresh = useCallback((): void => {
    if (!currentPath) {
      return
    }

    void loadDirectory(currentPath)
  }, [currentPath, loadDirectory])

  const selectEntry = useCallback((entry: FileEntry | null): void => {
    setSelectedPath(entry?.path ?? null)
  }, [])

  const setViewMode = useCallback((nextViewMode: ViewMode): void => {
    setViewModeState(nextViewMode)
  }, [])

  const setSortState = useCallback((nextSortState: SortState): void => {
    setSortStateValue(nextSortState)
  }, [])

  useEffect(() => {
    window.localStorage.setItem(VIEW_MODE_STORAGE_KEY, viewMode)
  }, [viewMode])

  useEffect(() => {
    window.localStorage.setItem(SORT_STATE_STORAGE_KEY, JSON.stringify(sortState))
  }, [sortState])

  const visibleEntries = useMemo(() => {
    if (!listing) {
      return []
    }

    const normalizedQuery = searchQuery.trim().toLocaleLowerCase('ru')
    const filteredEntries = normalizedQuery
      ? listing.entries.filter((entry) =>
          entry.name.toLocaleLowerCase('ru').includes(normalizedQuery)
        )
      : listing.entries

    return [...filteredEntries].sort((firstEntry, secondEntry) =>
      compareEntries(firstEntry, secondEntry, sortState)
    )
  }, [listing, searchQuery, sortState])

  const selectedEntry = useMemo(() => {
    if (!selectedPath) {
      return null
    }

    return visibleEntries.find((entry) => entry.path === selectedPath) ?? null
  }, [selectedPath, visibleEntries])

  const folderCount = useMemo(
    () => visibleEntries.filter((entry) => entry.kind === 'directory').length,
    [visibleEntries]
  )

  const fileCount = visibleEntries.length - folderCount

  const openEntry = useCallback(
    async (entry: FileEntry): Promise<void> => {
      if (entry.kind === 'directory') {
        await navigateTo(entry.path)
        return
      }

      const openResult = await explorerApi.openPath(entry.path)

      if (!openResult.ok) {
        showNotice(openResult.error ?? 'Не удалось открыть файл')
      }
    },
    [navigateTo, showNotice]
  )

  const revealEntry = useCallback(
    async (entry: FileEntry): Promise<void> => {
      try {
        await explorerApi.revealPath(entry.path)
      } catch {
        showNotice('Не удалось показать файл в проводнике')
      }
    },
    [showNotice]
  )

  const copyEntryPath = useCallback(
    async (entry: FileEntry): Promise<void> => {
      try {
        await navigator.clipboard.writeText(entry.path)
        showNotice('Путь скопирован')
      } catch {
        showNotice('Не удалось скопировать путь')
      }
    },
    [showNotice]
  )

  const canGoBack = navigationHistory.index > 0
  const canGoForward = navigationHistory.index < navigationHistory.entries.length - 1
  const canGoUp = Boolean(listing?.parentPath)

  const contextValue = useMemo(
    () => ({
      systemInfo,
      currentPath,
      listing,
      status,
      isLoading,
      errorMessage,
      canGoBack,
      canGoForward,
      canGoUp,
      selectedEntry,
      searchQuery,
      viewMode,
      sortState,
      visibleEntries,
      folderCount,
      fileCount,
      notice,
      navigateTo,
      goBack,
      goForward,
      goUp,
      refresh,
      selectEntry,
      setSearchQuery,
      setViewMode,
      setSortState,
      openEntry,
      revealEntry,
      copyEntryPath,
      showNotice
    }),
    [
      systemInfo,
      currentPath,
      listing,
      status,
      isLoading,
      errorMessage,
      canGoBack,
      canGoForward,
      canGoUp,
      selectedEntry,
      searchQuery,
      viewMode,
      sortState,
      visibleEntries,
      folderCount,
      fileCount,
      notice,
      navigateTo,
      goBack,
      goForward,
      goUp,
      refresh,
      selectEntry,
      setViewMode,
      setSortState,
      openEntry,
      revealEntry,
      copyEntryPath,
      showNotice
    ]
  )

  return <ExplorerContext.Provider value={contextValue}>{children}</ExplorerContext.Provider>
}

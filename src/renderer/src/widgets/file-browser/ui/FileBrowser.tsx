import { FolderOpen, SearchX } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { useExplorer } from '@renderer/app/providers/explorer/useExplorer'
import type { FileEntry } from '@shared/contracts'
import { EntryCard } from '@renderer/entities/entry/ui/EntryCard'
import { EntryRow } from '@renderer/entities/entry/ui/EntryRow'
import { EntryContextMenu } from '@renderer/features/entry-context-menu/ui/EntryContextMenu'
import { EmptyState } from '@renderer/shared/ui/EmptyState'
import { ErrorState } from '@renderer/shared/ui/ErrorState'
import { cn } from '@renderer/shared/lib/cn'
import { FileBrowserSkeleton } from '@renderer/widgets/file-browser/ui/FileBrowserSkeleton'

interface ContextMenuState {
  entry: FileEntry
  x: number
  y: number
}

export function FileBrowser(): React.JSX.Element | null {
  const {
    listing,
    status,
    isLoading,
    errorMessage,
    visibleEntries,
    viewMode,
    selectedEntry,
    searchQuery,
    systemInfo,
    selectEntry,
    openEntry,
    refresh,
    navigateTo
  } = useExplorer()

  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null)
  const isInitialLoading = !listing && isLoading
  const isSearching = searchQuery.trim().length > 0

  if (status === 'error') {
    return (
      <div className="file-browser">
        <ErrorState
          message={errorMessage ?? 'Проверьте путь и попробуйте снова.'}
          onRetry={refresh}
          onGoHome={() => {
            if (systemInfo) {
              void navigateTo(systemInfo.homePath)
            }
          }}
        />
      </div>
    )
  }

  if (isInitialLoading) {
    return (
      <div className="file-browser">
        <FileBrowserSkeleton viewMode={viewMode} />
      </div>
    )
  }

  if (!listing) {
    return null
  }

  const handleContextMenu = (entry: FileEntry, position: { x: number; y: number }): void => {
    selectEntry(entry)
    setContextMenu({ entry, x: position.x, y: position.y })
  }

  return (
    <div className="file-browser" onClick={() => selectEntry(null)}>
      {isLoading ? <div className="file-browser-loading-bar" /> : null}
      <AnimatePresence mode="wait">
        <motion.div
          key={listing.path}
          className={cn('file-browser-content', isLoading && 'is-refreshing')}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          {visibleEntries.length === 0 ? (
            isSearching ? (
              <EmptyState
                icon={SearchX}
                title="Ничего не найдено"
                description={`По запросу «${searchQuery.trim()}» нет совпадений в этой папке.`}
              />
            ) : (
              <EmptyState
                icon={FolderOpen}
                title="Здесь пока пусто"
                description="В этой папке нет файлов и подпапок."
              />
            )
          ) : viewMode === 'grid' ? (
            <div className="entry-grid">
              {visibleEntries.map((entry, index) => (
                <EntryCard
                  key={entry.path}
                  entry={entry}
                  index={index}
                  isSelected={selectedEntry?.path === entry.path}
                  onSelect={selectEntry}
                  onOpen={(item) => void openEntry(item)}
                  onContextMenu={handleContextMenu}
                />
              ))}
            </div>
          ) : (
            <div className="entry-list">
              {visibleEntries.map((entry, index) => (
                <EntryRow
                  key={entry.path}
                  entry={entry}
                  index={index}
                  isSelected={selectedEntry?.path === entry.path}
                  onSelect={selectEntry}
                  onOpen={(item) => void openEntry(item)}
                  onContextMenu={handleContextMenu}
                />
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      <AnimatePresence>
        {contextMenu ? (
          <EntryContextMenu
            entry={contextMenu.entry}
            x={contextMenu.x}
            y={contextMenu.y}
            onClose={() => setContextMenu(null)}
          />
        ) : null}
      </AnimatePresence>
    </div>
  )
}

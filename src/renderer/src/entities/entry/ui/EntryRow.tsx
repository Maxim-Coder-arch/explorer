import { motion } from 'motion/react'
import type { MouseEvent } from 'react'
import { cn } from '@renderer/shared/lib/cn'
import type { FileEntry } from '@renderer/entities/entry/model/types'
import { formatBytes, formatDate } from '@renderer/entities/entry/lib/format'
import { EntryIcon } from '@renderer/entities/entry/ui/EntryIcon'

interface EntryRowProps {
  entry: FileEntry
  index: number
  isSelected: boolean
  onSelect: (entry: FileEntry) => void
  onOpen: (entry: FileEntry) => void
  onContextMenu: (entry: FileEntry, position: { x: number; y: number }) => void
}

export function EntryRow({
  entry,
  index,
  isSelected,
  onSelect,
  onOpen,
  onContextMenu
}: EntryRowProps): React.JSX.Element {
  const handleContextMenu = (event: MouseEvent<HTMLButtonElement>): void => {
    event.preventDefault()
    event.stopPropagation()
    onContextMenu(entry, { x: event.clientX, y: event.clientY })
  }

  const handleSelect = (event: MouseEvent<HTMLButtonElement>): void => {
    event.stopPropagation()
    onSelect(entry)
  }

  const handleOpen = (event: MouseEvent<HTMLButtonElement>): void => {
    event.stopPropagation()
    onOpen(entry)
  }

  return (
    <motion.button
      type="button"
      layout
      className={cn('entry-row', isSelected && 'is-selected')}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10 }}
      transition={{
        duration: 0.24,
        delay: Math.min(index * 0.008, 0.16),
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{ x: 2 }}
      onClick={handleSelect}
      onDoubleClick={handleOpen}
      onContextMenu={handleContextMenu}
      title={entry.name}
    >
      <EntryIcon entry={entry} size="small" />
      <span className="entry-row-name">{entry.name}</span>
      <span className="entry-row-date">{formatDate(entry.modifiedAt)}</span>
      <span className="entry-row-size">
        {entry.kind === 'directory' ? '—' : formatBytes(entry.size)}
      </span>
    </motion.button>
  )
}

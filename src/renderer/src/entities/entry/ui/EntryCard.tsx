import { motion } from 'motion/react'
import type { MouseEvent } from 'react'
import { cn } from '@renderer/shared/lib/cn'
import type { FileEntry } from '@renderer/entities/entry/model/types'
import { formatBytes } from '@renderer/entities/entry/lib/format'
import { EntryIcon } from '@renderer/entities/entry/ui/EntryIcon'

interface EntryCardProps {
  entry: FileEntry
  index: number
  isSelected: boolean
  onSelect: (entry: FileEntry) => void
  onOpen: (entry: FileEntry) => void
  onContextMenu: (entry: FileEntry, position: { x: number; y: number }) => void
}

export function EntryCard({
  entry,
  index,
  isSelected,
  onSelect,
  onOpen,
  onContextMenu
}: EntryCardProps): React.JSX.Element {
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

  const metaLabel = entry.kind === 'directory' ? 'Папка' : formatBytes(entry.size)

  return (
    <motion.button
      type="button"
      layout
      className={cn('entry-card', isSelected && 'is-selected')}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.28,
        delay: Math.min(index * 0.012, 0.2),
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
      onClick={handleSelect}
      onDoubleClick={handleOpen}
      onContextMenu={handleContextMenu}
      title={entry.name}
    >
      <EntryIcon entry={entry} />
      <span className="entry-card-name">{entry.name}</span>
      <span className="entry-card-meta">{metaLabel}</span>
    </motion.button>
  )
}

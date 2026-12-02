import { Copy, FolderOpen, FolderSearch } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect } from 'react'
import { useExplorer } from '@renderer/app/providers/explorer/useExplorer'
import type { FileEntry } from '@shared/contracts'

const MENU_WIDTH = 232
const MENU_HEIGHT = 168
const VIEWPORT_MARGIN = 12

interface EntryContextMenuProps {
  entry: FileEntry
  x: number
  y: number
  onClose: () => void
}

export function EntryContextMenu({
  entry,
  x,
  y,
  onClose
}: EntryContextMenuProps): React.JSX.Element {
  const { openEntry, revealEntry, copyEntryPath } = useExplorer()

  const left = Math.min(x, window.innerWidth - MENU_WIDTH - VIEWPORT_MARGIN)
  const top = Math.min(y, window.innerHeight - MENU_HEIGHT - VIEWPORT_MARGIN)

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent): void => {
      const targetElement = event.target as HTMLElement | null

      if (!targetElement?.closest('.context-menu')) {
        onClose()
      }
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown, true)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const runAction = (action: () => Promise<void>): void => {
    onClose()
    void action()
  }

  return (
    <motion.div
      className="context-menu glass-panel"
      style={{ left, top }}
      initial={{ opacity: 0, scale: 0.94, y: -4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      onClick={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        className="context-menu-item"
        onClick={() => runAction(() => openEntry(entry))}
      >
        <FolderOpen size={15} />
        Открыть
      </button>
      <button
        type="button"
        className="context-menu-item"
        onClick={() => runAction(() => revealEntry(entry))}
      >
        <FolderSearch size={15} />
        Показать в проводнике
      </button>
      <div className="context-menu-divider" />
      <button
        type="button"
        className="context-menu-item"
        onClick={() => runAction(() => copyEntryPath(entry))}
      >
        <Copy size={15} />
        Копировать путь
      </button>
    </motion.div>
  )
}

import { ArrowDown, ArrowDownAZ, ArrowUp, ArrowUpDown, CalendarClock, Ruler } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useExplorer } from '@renderer/app/providers/explorer/useExplorer'
import type { SortKey } from '@renderer/app/providers/explorer/explorer-context'
import { IconButton } from '@renderer/shared/ui/IconButton'
import { cn } from '@renderer/shared/lib/cn'

interface SortOption {
  key: SortKey
  label: string
  icon: LucideIcon
}

const SORT_OPTIONS: SortOption[] = [
  { key: 'name', label: 'По имени', icon: ArrowDownAZ },
  { key: 'modified', label: 'По дате', icon: CalendarClock },
  { key: 'size', label: 'По размеру', icon: Ruler }
]

export function SortMenu(): React.JSX.Element {
  const { sortState, setSortState } = useExplorer()
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handlePointerDown = (event: PointerEvent): void => {
      const targetNode = event.target as Node

      if (!containerRef.current?.contains(targetNode)) {
        setIsOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <div className="sort-menu" ref={containerRef}>
      <IconButton
        label="Сортировка"
        variant="glass"
        onClick={() => setIsOpen((currentValue) => !currentValue)}
      >
        <ArrowUpDown size={15} />
      </IconButton>
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            className="sort-popover"
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {SORT_OPTIONS.map((option) => {
              const IconComponent = option.icon
              const isActive = option.key === sortState.key

              return (
                <button
                  key={option.key}
                  type="button"
                  className={cn('sort-option', isActive && 'is-active')}
                  onClick={() => {
                    setSortState({ key: option.key, direction: sortState.direction })
                    setIsOpen(false)
                  }}
                >
                  <span className="sort-option-label">
                    <IconComponent size={15} />
                    {option.label}
                  </span>
                  {isActive ? <span className="sort-option-dot" /> : null}
                </button>
              )
            })}
            <div className="sort-divider" />
            <button
              type="button"
              className={cn('sort-option', sortState.direction === 'asc' && 'is-active')}
              onClick={() => {
                setSortState({ key: sortState.key, direction: 'asc' })
                setIsOpen(false)
              }}
            >
              <span className="sort-option-label">
                <ArrowUp size={15} />
                По возрастанию
              </span>
            </button>
            <button
              type="button"
              className={cn('sort-option', sortState.direction === 'desc' && 'is-active')}
              onClick={() => {
                setSortState({ key: sortState.key, direction: 'desc' })
                setIsOpen(false)
              }}
            >
              <span className="sort-option-label">
                <ArrowDown size={15} />
                По убыванию
              </span>
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

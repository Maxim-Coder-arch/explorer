import { LayoutGrid, List } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import { useExplorer } from '@renderer/app/providers/explorer/useExplorer'
import type { ViewMode } from '@renderer/app/providers/explorer/explorer-context'
import { cn } from '@renderer/shared/lib/cn'

interface ViewModeOption {
  value: ViewMode
  label: string
  icon: LucideIcon
}

const VIEW_MODE_OPTIONS: ViewModeOption[] = [
  { value: 'grid', label: 'Сетка', icon: LayoutGrid },
  { value: 'list', label: 'Список', icon: List }
]

export function ViewModeSwitch(): React.JSX.Element {
  const { viewMode, setViewMode } = useExplorer()
  const activeIndex = VIEW_MODE_OPTIONS.findIndex((option) => option.value === viewMode)

  return (
    <div className="segmented-control" role="group" aria-label="Вид отображения">
      <motion.span
        className="segmented-control-indicator"
        animate={{ x: activeIndex * 30 }}
        transition={{ type: 'spring', stiffness: 480, damping: 36 }}
      />
      {VIEW_MODE_OPTIONS.map((option) => {
        const IconComponent = option.icon
        const isActive = option.value === viewMode

        return (
          <button
            key={option.value}
            type="button"
            className={cn('segmented-control-button', isActive && 'is-active')}
            aria-label={option.label}
            title={option.label}
            onClick={() => setViewMode(option.value)}
          >
            <IconComponent size={15} />
          </button>
        )
      })}
    </div>
  )
}

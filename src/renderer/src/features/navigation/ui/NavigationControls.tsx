import { ArrowLeft, ArrowRight, ArrowUp, RotateCw } from 'lucide-react'
import { useExplorer } from '@renderer/app/providers/explorer/useExplorer'
import { IconButton } from '@renderer/shared/ui/IconButton'
import { cn } from '@renderer/shared/lib/cn'

export function NavigationControls(): React.JSX.Element {
  const { canGoBack, canGoForward, canGoUp, isLoading, goBack, goForward, goUp, refresh } =
    useExplorer()

  return (
    <div className="navigation-controls">
      <IconButton label="Назад" onClick={goBack} disabled={!canGoBack}>
        <ArrowLeft size={16} />
      </IconButton>
      <IconButton label="Вперёд" onClick={goForward} disabled={!canGoForward}>
        <ArrowRight size={16} />
      </IconButton>
      <IconButton label="Наверх" onClick={goUp} disabled={!canGoUp}>
        <ArrowUp size={16} />
      </IconButton>
      <IconButton label="Обновить" onClick={refresh} disabled={isLoading}>
        <span className={cn('refresh-icon', isLoading && 'is-spinning')}>
          <RotateCw size={15} />
        </span>
      </IconButton>
    </div>
  )
}

import { FolderOpen, Maximize2, Minimize2, Minus, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ThemeSwitcher } from '@renderer/features/theme-switcher/ui/ThemeSwitcher'
import { windowApi } from '@renderer/shared/api/window-api'

export function TitleBar(): React.JSX.Element {
  const [isMaximized, setIsMaximized] = useState(false)

  useEffect(() => {
    let isMounted = true

    void windowApi.isMaximized().then((maximizedValue) => {
      if (isMounted) {
        setIsMaximized(maximizedValue)
      }
    })

    const unsubscribe = windowApi.onMaximizedChange((maximizedValue) => {
      setIsMaximized(maximizedValue)
    })

    return () => {
      isMounted = false
      unsubscribe()
    }
  }, [])

  const handleDoubleClick = (): void => {
    void windowApi.toggleMaximize().then((maximizedValue) => {
      setIsMaximized(maximizedValue)
    })
  }

  const handleMaximizeClick = (): void => {
    void windowApi.toggleMaximize().then((maximizedValue) => {
      setIsMaximized(maximizedValue)
    })
  }

  return (
    <header className="titlebar" onDoubleClick={handleDoubleClick}>
      <div className="titlebar-brand">
        <span className="titlebar-brand-mark">
          <FolderOpen size={15} />
        </span>
        <span className="titlebar-brand-name">Liquid Explorer</span>
      </div>
      <div className="titlebar-spacer" />
      <ThemeSwitcher />
      <div className="window-controls" onDoubleClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className="window-control"
          aria-label="Свернуть"
          title="Свернуть"
          onClick={() => void windowApi.minimize()}
        >
          <Minus size={15} />
        </button>
        <button
          type="button"
          className="window-control"
          aria-label={isMaximized ? 'Восстановить' : 'Развернуть'}
          title={isMaximized ? 'Восстановить' : 'Развернуть'}
          onClick={handleMaximizeClick}
        >
          {isMaximized ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
        </button>
        <button
          type="button"
          className="window-control window-control--close"
          aria-label="Закрыть"
          title="Закрыть"
          onClick={() => void windowApi.close()}
        >
          <X size={15} />
        </button>
      </div>
    </header>
  )
}

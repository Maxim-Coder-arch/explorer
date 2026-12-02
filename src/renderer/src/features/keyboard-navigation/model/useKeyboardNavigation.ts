import { useEffect } from 'react'
import { useExplorer } from '@renderer/app/providers/explorer/useExplorer'

function isEditableTarget(target: EventTarget | null): boolean {
  const element = target as HTMLElement | null

  if (!element) {
    return false
  }

  return element.tagName === 'INPUT' || element.tagName === 'TEXTAREA' || element.isContentEditable
}

export function useKeyboardNavigation(): void {
  const { selectedEntry, visibleEntries, selectEntry, openEntry, goUp } = useExplorer()

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (isEditableTarget(event.target) || event.altKey || event.ctrlKey || event.metaKey) {
        return
      }

      if (event.key === 'Enter' && selectedEntry) {
        event.preventDefault()
        void openEntry(selectedEntry)
        return
      }

      if (event.key === 'Backspace') {
        event.preventDefault()
        goUp()
        return
      }

      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        if (visibleEntries.length === 0) {
          return
        }

        event.preventDefault()

        const currentIndex = selectedEntry
          ? visibleEntries.findIndex((entry) => entry.path === selectedEntry.path)
          : -1
        const step = event.key === 'ArrowDown' ? 1 : -1
        const nextIndex =
          currentIndex === -1
            ? 0
            : Math.min(Math.max(currentIndex + step, 0), visibleEntries.length - 1)

        selectEntry(visibleEntries[nextIndex])
        return
      }

      if (event.key === 'Escape' && selectedEntry) {
        selectEntry(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedEntry, visibleEntries, selectEntry, openEntry, goUp])
}

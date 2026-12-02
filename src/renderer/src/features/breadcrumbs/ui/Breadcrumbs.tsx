import { ChevronRight, HardDrive } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useExplorer } from '@renderer/app/providers/explorer/useExplorer'
import { cn } from '@renderer/shared/lib/cn'

export function Breadcrumbs(): React.JSX.Element {
  const { listing, navigateTo } = useExplorer()
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const segments = listing?.segments ?? []
  const currentListingPath = listing?.path

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current

    if (scrollContainer) {
      scrollContainer.scrollLeft = scrollContainer.scrollWidth
    }
  }, [currentListingPath])

  return (
    <nav className="breadcrumbs" aria-label="Текущий путь" ref={scrollContainerRef}>
      {segments.map((segment, index) => {
        const isFirstSegment = index === 0
        const isLastSegment = index === segments.length - 1

        return (
          <div className="breadcrumb-item" key={segment.path}>
            {!isFirstSegment ? <ChevronRight className="breadcrumb-separator" size={13} /> : null}
            <button
              type="button"
              className={cn('breadcrumb-button', isLastSegment && 'is-active')}
              title={segment.path}
              onClick={() => {
                if (!isLastSegment) {
                  void navigateTo(segment.path)
                }
              }}
            >
              {isFirstSegment ? <HardDrive size={13} /> : null}
              <span className="breadcrumb-label">{segment.name}</span>
            </button>
          </div>
        )
      })}
    </nav>
  )
}

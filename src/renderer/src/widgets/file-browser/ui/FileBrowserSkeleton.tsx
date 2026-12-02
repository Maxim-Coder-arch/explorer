import type { ViewMode } from '@renderer/app/providers/explorer/explorer-context'

interface FileBrowserSkeletonProps {
  viewMode: ViewMode
}

const SKELETON_ITEMS = Array.from({ length: 14 }, (_, index) => index)

export function FileBrowserSkeleton({ viewMode }: FileBrowserSkeletonProps): React.JSX.Element {
  return (
    <div className={viewMode === 'grid' ? 'entry-grid' : 'entry-list'}>
      {SKELETON_ITEMS.map((item) => (
        <div
          key={item}
          className={viewMode === 'grid' ? 'skeleton-card' : 'skeleton-row'}
          style={{ animationDelay: `${item * 60}ms` }}
        />
      ))}
    </div>
  )
}

import { cn } from '@renderer/shared/lib/cn'
import type { FileEntry } from '@renderer/entities/entry/model/types'
import { resolveEntryIcon } from '@renderer/entities/entry/lib/entry-icon'

interface EntryIconProps {
  entry: FileEntry
  size?: 'small' | 'medium'
}

export function EntryIcon({ entry, size = 'medium' }: EntryIconProps): React.JSX.Element {
  const { icon: IconComponent, tone } = resolveEntryIcon(entry)
  const iconSize = size === 'small' ? 18 : 28

  return (
    <span className={cn('entry-icon', `tone-${tone}`, size === 'small' && 'entry-icon--small')}>
      <IconComponent size={iconSize} strokeWidth={1.8} />
    </span>
  )
}

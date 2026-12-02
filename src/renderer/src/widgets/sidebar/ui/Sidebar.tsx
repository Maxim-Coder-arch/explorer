import {
  Download,
  FileText,
  HardDrive,
  Home,
  Image,
  Music,
  Monitor,
  Sparkles,
  Video
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import { useExplorer } from '@renderer/app/providers/explorer/useExplorer'
import type { QuickAccessIcon } from '@shared/contracts'
import { cn } from '@renderer/shared/lib/cn'

const QUICK_ACCESS_ICONS: Record<QuickAccessIcon, LucideIcon> = {
  home: Home,
  desktop: Monitor,
  documents: FileText,
  downloads: Download,
  pictures: Image,
  music: Music,
  videos: Video
}

interface SidebarItemProps {
  label: string
  path: string
  icon: LucideIcon
  isActive: boolean
  onNavigate: (path: string) => void
}

function SidebarItem({
  label,
  path,
  icon: IconComponent,
  isActive,
  onNavigate
}: SidebarItemProps): React.JSX.Element {
  return (
    <button
      type="button"
      className={cn('sidebar-item', isActive && 'is-active')}
      title={path}
      onClick={() => onNavigate(path)}
    >
      {isActive ? (
        <motion.span
          className="sidebar-active-indicator"
          layoutId="sidebar-active-indicator"
          transition={{ type: 'spring', stiffness: 520, damping: 42 }}
        />
      ) : null}
      <span className="sidebar-item-icon">
        <IconComponent size={15} />
      </span>
      <span className="sidebar-item-label">{label}</span>
    </button>
  )
}

function isPathInside(targetPath: string, basePath: string): boolean {
  if (targetPath === basePath) {
    return true
  }

  const separator = basePath.includes('\\') ? '\\' : '/'
  const normalizedBasePath = basePath.endsWith(separator) ? basePath : `${basePath}${separator}`

  return targetPath.startsWith(normalizedBasePath)
}

export function Sidebar(): React.JSX.Element {
  const { systemInfo, currentPath, navigateTo } = useExplorer()
  const quickAccessItems = systemInfo?.quickAccess ?? []
  const drives = systemInfo?.drives ?? []
  const allItems = [...quickAccessItems, ...drives]

  const activeItem = allItems
    .filter((item) => isPathInside(currentPath, item.path))
    .sort((firstItem, secondItem) => secondItem.path.length - firstItem.path.length)[0]

  const handleNavigate = (targetPath: string): void => {
    void navigateTo(targetPath)
  }

  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-scroll">
        <section className="sidebar-section">
          <h2 className="sidebar-section-title">Быстрый доступ</h2>
          {quickAccessItems.map((item) => (
            <SidebarItem
              key={item.id}
              label={item.label}
              path={item.path}
              icon={QUICK_ACCESS_ICONS[item.icon]}
              isActive={activeItem?.id === item.id}
              onNavigate={handleNavigate}
            />
          ))}
        </section>
        <section className="sidebar-section">
          <h2 className="sidebar-section-title">Диски</h2>
          {drives.map((drive) => (
            <SidebarItem
              key={drive.id}
              label={drive.label}
              path={drive.path}
              icon={HardDrive}
              isActive={activeItem?.id === drive.id}
              onNavigate={handleNavigate}
            />
          ))}
        </section>
      </div>
      <div className="sidebar-footer">
        <span className="sidebar-footer-icon">
          <Sparkles size={14} />
        </span>
        <div className="sidebar-footer-text">
          <p className="sidebar-footer-title">Liquid Explorer</p>
          <p className="sidebar-footer-subtitle">Стеклянный проводник</p>
        </div>
      </div>
    </aside>
  )
}

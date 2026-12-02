import { app } from 'electron'
import { promises as fileSystem } from 'fs'
import type {
  DriveItem,
  QuickAccessIcon,
  QuickAccessItem,
  SystemInfo
} from '../../shared/contracts'

type SystemFolderName = Parameters<typeof app.getPath>[0]

interface QuickAccessDefinition {
  id: string
  label: string
  icon: QuickAccessIcon
  folderName: SystemFolderName
}

const QUICK_ACCESS_DEFINITIONS: QuickAccessDefinition[] = [
  { id: 'home', label: 'Главная', icon: 'home', folderName: 'home' },
  { id: 'desktop', label: 'Рабочий стол', icon: 'desktop', folderName: 'desktop' },
  { id: 'documents', label: 'Документы', icon: 'documents', folderName: 'documents' },
  { id: 'downloads', label: 'Загрузки', icon: 'downloads', folderName: 'downloads' },
  { id: 'pictures', label: 'Изображения', icon: 'pictures', folderName: 'pictures' },
  { id: 'music', label: 'Музыка', icon: 'music', folderName: 'music' },
  { id: 'videos', label: 'Видео', icon: 'videos', folderName: 'videos' }
]

async function pathExists(targetPath: string): Promise<boolean> {
  try {
    await fileSystem.access(targetPath)
    return true
  } catch {
    return false
  }
}

async function resolveQuickAccessItems(): Promise<QuickAccessItem[]> {
  const resolvedItems = await Promise.all(
    QUICK_ACCESS_DEFINITIONS.map(async (definition) => {
      try {
        const folderPath = app.getPath(definition.folderName)
        const folderExists = await pathExists(folderPath)

        if (!folderExists) {
          return null
        }

        return {
          id: definition.id,
          label: definition.label,
          icon: definition.icon,
          path: folderPath
        }
      } catch {
        return null
      }
    })
  )

  return resolvedItems.filter((item): item is QuickAccessItem => item !== null)
}

async function listWindowsDrives(): Promise<DriveItem[]> {
  const driveLetters = 'CDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
  const resolvedDrives = await Promise.all(
    driveLetters.map(async (driveLetter) => {
      const drivePath = `${driveLetter}:\\`
      const driveExists = await pathExists(drivePath)

      if (!driveExists) {
        return null
      }

      return {
        id: `drive-${driveLetter}`,
        label: `Диск ${driveLetter}:`,
        path: drivePath
      }
    })
  )

  return resolvedDrives.filter((drive): drive is DriveItem => drive !== null)
}

function listUnixRoots(): DriveItem[] {
  return [
    {
      id: 'root',
      label: 'Файловая система',
      path: '/'
    }
  ]
}

export async function getSystemInfo(): Promise<SystemInfo> {
  const quickAccess = await resolveQuickAccessItems()
  const drives = process.platform === 'win32' ? await listWindowsDrives() : listUnixRoots()

  return {
    platform: process.platform,
    homePath: app.getPath('home'),
    quickAccess,
    drives
  }
}

import { promises as fileSystem } from 'fs'
import path from 'path'
import type { DirectoryListing, FileEntry, PathSegment } from '../../shared/contracts'

const IGNORED_ENTRY_NAMES = new Set([
  'desktop.ini',
  'thumbs.db',
  '$recycle.bin',
  'system volume information',
  '.ds_store'
])

function isIgnoredEntry(entryName: string): boolean {
  const normalizedName = entryName.toLowerCase()
  return entryName.startsWith('.') || IGNORED_ENTRY_NAMES.has(normalizedName)
}

function compareEntries(firstEntry: FileEntry, secondEntry: FileEntry): number {
  if (firstEntry.kind !== secondEntry.kind) {
    return firstEntry.kind === 'directory' ? -1 : 1
  }

  return firstEntry.name.localeCompare(secondEntry.name, 'ru', {
    numeric: true,
    sensitivity: 'base'
  })
}

function buildPathSegments(targetPath: string): PathSegment[] {
  const parsedPath = path.parse(targetPath)
  const rootPath = parsedPath.root
  const rootName = rootPath.replace(/[\\/]+$/, '') || rootPath
  const segments: PathSegment[] = [{ name: rootName, path: rootPath }]
  const relativePath = targetPath.slice(rootPath.length)
  const pathParts = relativePath.split(path.sep).filter(Boolean)

  let accumulatedPath = rootPath

  for (const pathPart of pathParts) {
    accumulatedPath = path.join(accumulatedPath, pathPart)
    segments.push({ name: pathPart, path: accumulatedPath })
  }

  return segments
}

function resolveParentPath(targetPath: string): string | null {
  const parentPath = path.dirname(targetPath)

  if (parentPath === targetPath) {
    return null
  }

  return parentPath
}

async function mapDirectoryEntry(parentPath: string, entryName: string): Promise<FileEntry | null> {
  const entryPath = path.join(parentPath, entryName)

  try {
    const entryStats = await fileSystem.stat(entryPath)
    const isDirectory = entryStats.isDirectory()

    return {
      name: entryName,
      path: entryPath,
      kind: isDirectory ? 'directory' : 'file',
      size: isDirectory ? 0 : entryStats.size,
      modifiedAt: entryStats.mtimeMs,
      extension: isDirectory ? '' : path.extname(entryName).slice(1).toLowerCase()
    }
  } catch {
    return null
  }
}

export async function readDirectory(targetPath: string): Promise<DirectoryListing> {
  const resolvedPath = path.resolve(targetPath)
  const directoryEntries = await fileSystem.readdir(resolvedPath, { withFileTypes: true })
  const visibleEntryNames = directoryEntries
    .map((directoryEntry) => directoryEntry.name)
    .filter((entryName) => !isIgnoredEntry(entryName))

  const mappedEntries = await Promise.all(
    visibleEntryNames.map((entryName) => mapDirectoryEntry(resolvedPath, entryName))
  )

  const entries = mappedEntries.filter((entry): entry is FileEntry => entry !== null)
  entries.sort(compareEntries)

  return {
    path: resolvedPath,
    parentPath: resolveParentPath(resolvedPath),
    segments: buildPathSegments(resolvedPath),
    entries
  }
}

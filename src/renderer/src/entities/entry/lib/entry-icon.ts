import {
  AppWindow,
  Database,
  File,
  FileArchive,
  FileAudio,
  FileCode2,
  FileCog,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileType,
  FileVideo,
  Folder,
  Presentation
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { FileEntry } from '@renderer/entities/entry/model/types'

export type EntryTone =
  | 'folder'
  | 'image'
  | 'video'
  | 'audio'
  | 'archive'
  | 'code'
  | 'document'
  | 'spreadsheet'
  | 'presentation'
  | 'pdf'
  | 'font'
  | 'executable'
  | 'database'
  | 'config'
  | 'generic'

interface EntryIconDefinition {
  icon: LucideIcon
  tone: EntryTone
}

const EXTENSION_TONES: Record<string, EntryTone> = {
  jpg: 'image',
  jpeg: 'image',
  png: 'image',
  gif: 'image',
  webp: 'image',
  bmp: 'image',
  svg: 'image',
  ico: 'image',
  avif: 'image',
  heic: 'image',
  mp4: 'video',
  mkv: 'video',
  mov: 'video',
  avi: 'video',
  webm: 'video',
  wmv: 'video',
  flv: 'video',
  mp3: 'audio',
  wav: 'audio',
  flac: 'audio',
  ogg: 'audio',
  m4a: 'audio',
  aac: 'audio',
  opus: 'audio',
  zip: 'archive',
  rar: 'archive',
  '7z': 'archive',
  tar: 'archive',
  gz: 'archive',
  bz2: 'archive',
  xz: 'archive',
  js: 'code',
  jsx: 'code',
  ts: 'code',
  tsx: 'code',
  html: 'code',
  css: 'code',
  scss: 'code',
  less: 'code',
  py: 'code',
  java: 'code',
  c: 'code',
  cpp: 'code',
  h: 'code',
  cs: 'code',
  go: 'code',
  rs: 'code',
  rb: 'code',
  php: 'code',
  sh: 'code',
  md: 'document',
  txt: 'document',
  doc: 'document',
  docx: 'document',
  rtf: 'document',
  odt: 'document',
  xls: 'spreadsheet',
  xlsx: 'spreadsheet',
  csv: 'spreadsheet',
  ods: 'spreadsheet',
  ppt: 'presentation',
  pptx: 'presentation',
  odp: 'presentation',
  pdf: 'pdf',
  ttf: 'font',
  otf: 'font',
  woff: 'font',
  woff2: 'font',
  exe: 'executable',
  msi: 'executable',
  bat: 'executable',
  cmd: 'executable',
  lnk: 'executable',
  app: 'executable',
  db: 'database',
  sqlite: 'database',
  sqlite3: 'database',
  sql: 'database',
  json: 'config',
  xml: 'config',
  yml: 'config',
  yaml: 'config',
  toml: 'config',
  ini: 'config',
  env: 'config'
}

const TONE_ICONS: Record<EntryTone, LucideIcon> = {
  folder: Folder,
  image: FileImage,
  video: FileVideo,
  audio: FileAudio,
  archive: FileArchive,
  code: FileCode2,
  document: FileText,
  spreadsheet: FileSpreadsheet,
  presentation: Presentation,
  pdf: FileText,
  font: FileType,
  executable: AppWindow,
  database: Database,
  config: FileCog,
  generic: File
}

export function resolveEntryIcon(
  entry: Pick<FileEntry, 'kind' | 'extension'>
): EntryIconDefinition {
  if (entry.kind === 'directory') {
    return { icon: Folder, tone: 'folder' }
  }

  const tone = EXTENSION_TONES[entry.extension] ?? 'generic'

  return { icon: TONE_ICONS[tone], tone }
}

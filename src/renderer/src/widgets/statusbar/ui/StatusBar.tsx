import { useExplorer } from '@renderer/app/providers/explorer/useExplorer'
import { formatBytes, formatCount } from '@renderer/entities/entry/lib/format'

export function StatusBar(): React.JSX.Element {
  const { folderCount, fileCount, selectedEntry, currentPath, isLoading } = useExplorer()

  return (
    <footer className="statusbar">
      <div className="statusbar-summary">
        {isLoading ? (
          <span className="statusbar-loading">
            <span className="statusbar-pulse" />
            Загрузка…
          </span>
        ) : (
          <>
            <span>{formatCount(folderCount, ['папка', 'папки', 'папок'])}</span>
            <span className="statusbar-divider" />
            <span>{formatCount(fileCount, ['файл', 'файла', 'файлов'])}</span>
          </>
        )}
      </div>
      <div className="statusbar-details">
        {selectedEntry ? (
          <>
            <span className="statusbar-selected-name">{selectedEntry.name}</span>
            {selectedEntry.kind === 'file' ? (
              <span className="statusbar-selected-size">{formatBytes(selectedEntry.size)}</span>
            ) : null}
          </>
        ) : (
          <span className="statusbar-path" title={currentPath}>
            {currentPath}
          </span>
        )}
      </div>
    </footer>
  )
}

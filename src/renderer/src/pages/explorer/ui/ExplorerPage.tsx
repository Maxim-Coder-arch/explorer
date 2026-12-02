import { useKeyboardNavigation } from '@renderer/features/keyboard-navigation/model/useKeyboardNavigation'
import { TitleBar } from '@renderer/widgets/titlebar/ui/TitleBar'
import { Sidebar } from '@renderer/widgets/sidebar/ui/Sidebar'
import { Toolbar } from '@renderer/widgets/toolbar/ui/Toolbar'
import { FileBrowser } from '@renderer/widgets/file-browser/ui/FileBrowser'
import { StatusBar } from '@renderer/widgets/statusbar/ui/StatusBar'
import { ToastHost } from '@renderer/widgets/toast/ui/ToastHost'
import { AmbientBackground } from '@renderer/pages/explorer/ui/AmbientBackground'

export function ExplorerPage(): React.JSX.Element {
  useKeyboardNavigation()

  return (
    <div className="app-shell">
      <AmbientBackground />
      <div className="app-window">
        <TitleBar />
        <div className="app-body">
          <Sidebar />
          <main className="workspace glass-panel">
            <Toolbar />
            <FileBrowser />
            <StatusBar />
          </main>
        </div>
      </div>
      <ToastHost />
    </div>
  )
}

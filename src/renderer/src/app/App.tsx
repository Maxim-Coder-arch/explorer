import { ExplorerProvider } from '@renderer/app/providers/explorer/ExplorerProvider'
import { ThemeProvider } from '@renderer/app/providers/theme/ThemeProvider'
import { ExplorerPage } from '@renderer/pages/explorer/ui/ExplorerPage'

function App(): React.JSX.Element {
  return (
    <ThemeProvider>
      <ExplorerProvider>
        <ExplorerPage />
      </ExplorerProvider>
    </ThemeProvider>
  )
}

export default App

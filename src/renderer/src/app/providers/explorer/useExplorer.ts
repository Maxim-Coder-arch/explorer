import { useContext } from 'react'
import { ExplorerContext } from '@renderer/app/providers/explorer/explorer-context'
import type { ExplorerContextValue } from '@renderer/app/providers/explorer/explorer-context'

export function useExplorer(): ExplorerContextValue {
  const context = useContext(ExplorerContext)

  if (!context) {
    throw new Error('useExplorer должен использоваться внутри ExplorerProvider')
  }

  return context
}

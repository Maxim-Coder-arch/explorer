import { useContext } from 'react'
import { ThemeContext } from '@renderer/app/providers/theme/theme-context'
import type { ThemeContextValue } from '@renderer/app/providers/theme/theme-context'

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme должен использоваться внутри ThemeProvider')
  }

  return context
}

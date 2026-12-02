import { useCallback, useEffect, useMemo, useState } from 'react'
import type { PropsWithChildren } from 'react'
import { flushSync } from 'react-dom'
import { ThemeContext } from '@renderer/app/providers/theme/theme-context'
import type { Theme, ThemeOrigin } from '@renderer/app/providers/theme/theme-context'

const THEME_STORAGE_KEY = 'liquid-explorer:theme'

function readInitialTheme(): Theme {
  const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)

  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme
  }

  const prefersDarkTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefersDarkTheme ? 'dark' : 'light'
}

function supportsViewTransitions(): boolean {
  return typeof document.startViewTransition === 'function'
}

function applyThemeToDocument(nextTheme: Theme): void {
  document.documentElement.dataset.theme = nextTheme
  window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
}

export function ThemeProvider({ children }: PropsWithChildren): React.JSX.Element {
  const [theme, setThemeState] = useState<Theme>(readInitialTheme)

  useEffect(() => {
    applyThemeToDocument(theme)
  }, [theme])

  const setTheme = useCallback((nextTheme: Theme) => {
    applyThemeToDocument(nextTheme)
    setThemeState(nextTheme)
  }, [])

  const toggleTheme = useCallback(
    (origin?: ThemeOrigin) => {
      const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark'

      if (origin) {
        document.documentElement.style.setProperty('--theme-origin-x', `${origin.x}px`)
        document.documentElement.style.setProperty('--theme-origin-y', `${origin.y}px`)
      }

      if (!supportsViewTransitions()) {
        setTheme(nextTheme)
        return
      }

      document.startViewTransition(() => {
        applyThemeToDocument(nextTheme)

        flushSync(() => {
          setThemeState(nextTheme)
        })
      })
    },
    [theme, setTheme]
  )

  const contextValue = useMemo(
    () => ({
      theme,
      toggleTheme,
      setTheme
    }),
    [theme, toggleTheme, setTheme]
  )

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>
}

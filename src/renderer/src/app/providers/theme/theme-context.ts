import { createContext } from 'react'

export type Theme = 'light' | 'dark'

export interface ThemeOrigin {
  x: number
  y: number
}

export interface ThemeContextValue {
  theme: Theme
  toggleTheme: (origin?: ThemeOrigin) => void
  setTheme: (theme: Theme) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

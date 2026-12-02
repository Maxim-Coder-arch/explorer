import { Moon, Sun } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import type { MouseEvent } from 'react'
import { useTheme } from '@renderer/app/providers/theme/useTheme'
import { IconButton } from '@renderer/shared/ui/IconButton'

export function ThemeSwitcher(): React.JSX.Element {
  const { theme, toggleTheme } = useTheme()
  const isDarkTheme = theme === 'dark'

  const handleToggle = (event: MouseEvent<HTMLButtonElement>): void => {
    const buttonBounds = event.currentTarget.getBoundingClientRect()

    toggleTheme({
      x: buttonBounds.left + buttonBounds.width / 2,
      y: buttonBounds.top + buttonBounds.height / 2
    })
  }

  return (
    <IconButton
      label={isDarkTheme ? 'Включить светлую тему' : 'Включить тёмную тему'}
      onClick={handleToggle}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          className="theme-switcher-icon"
          initial={{ opacity: 0, rotate: -70, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 70, scale: 0.6 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          {isDarkTheme ? <Sun size={17} /> : <Moon size={17} />}
        </motion.span>
      </AnimatePresence>
    </IconButton>
  )
}

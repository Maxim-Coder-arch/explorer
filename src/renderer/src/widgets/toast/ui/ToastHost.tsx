import { Info } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useExplorer } from '@renderer/app/providers/explorer/useExplorer'

export function ToastHost(): React.JSX.Element {
  const { notice } = useExplorer()

  return (
    <div className="toast-anchor" aria-live="polite">
      <AnimatePresence>
        {notice ? (
          <motion.div
            key={notice}
            className="toast glass-panel"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <Info size={15} />
            <span>{notice}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

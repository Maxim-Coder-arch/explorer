import { ShieldAlert } from 'lucide-react'
import { motion } from 'motion/react'
import { Button } from '@renderer/shared/ui/Button'

interface ErrorStateProps {
  message: string
  onRetry: () => void
  onGoHome: () => void
}

export function ErrorState({ message, onRetry, onGoHome }: ErrorStateProps): React.JSX.Element {
  return (
    <motion.div
      className="empty-state"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="empty-state-icon empty-state-icon--danger">
        <ShieldAlert size={30} strokeWidth={1.6} />
      </span>
      <h2 className="empty-state-title">Не удалось открыть папку</h2>
      <p className="empty-state-description">{message}</p>
      <div className="empty-state-actions">
        <Button variant="primary" onClick={onRetry}>
          Повторить
        </Button>
        <Button variant="secondary" onClick={onGoHome}>
          На главную
        </Button>
      </div>
    </motion.div>
  )
}

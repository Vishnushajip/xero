import { useSyncExternalStore, type ReactNode } from 'react'
import { WifiOff } from 'lucide-react'

function networkSubscription(update: () => void) {
  window.addEventListener('online', update)
  window.addEventListener('offline', update)
  return () => {
    window.removeEventListener('online', update)
    window.removeEventListener('offline', update)
  }
}

export function OfflineNotice({
  message = 'No internet connection. External links are unavailable.',
}: {
  message?: string
}) {
  const online = useSyncExternalStore(
    networkSubscription,
    () => navigator.onLine,
    () => true,
  )
  return online ? null : (
    <div className="offline" role="status">
      <WifiOff size={17} aria-hidden />
      {message}
    </div>
  )
}

export function Loading({
  label = 'Loading',
  fullscreen = false,
  children,
}: {
  label?: string
  fullscreen?: boolean
  children?: ReactNode
}) {
  return (
    <div role="status" className={fullscreen ? 'loader loader--screen' : 'loader'}>
      {children ?? <span className="spinner" aria-hidden />}
      <span className={children ? 'sr-only' : undefined}>{label}</span>
    </div>
  )
}

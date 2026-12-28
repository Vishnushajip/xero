import { useSyncExternalStore } from 'react'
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
}: {
  label?: string
  fullscreen?: boolean
}) {
  return (
    <div role="status" className={fullscreen ? 'loader loader--screen' : 'loader'}>
      {fullscreen ? (
        <svg aria-hidden viewBox="0 0 1100 820" fill="none" stroke="currentColor">
          <g strokeDasharray="4 4">
            <circle cx="550" cy="370" r="260" />
            <circle cx="550" cy="370" r="130" />
            <path d="M325 80v570M775 80v570M550 140v520" />
          </g>
          <path d="M0 155H1100M0 287H1100M0 350H1100M0 413H1100M0 545H1100M0 555H1100" />
          <path
            className="guides"
            d="M0 -150L1100 850M0 850L1100 -150M0 -130L1100 870M0 870L1100 -130"
          />
        </svg>
      ) : (
        <span className="spinner" aria-hidden />
      )}
      <span>{label}</span>
    </div>
  )
}

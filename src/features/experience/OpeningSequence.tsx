import { Loading } from '../../shared/ui/Status'
import './launch.css'

const caption = 'Web development & SEO for service businesses.'

/** Coordinates share the same notch and arm proportions as crystalGeometry. */
export function OpeningSequence() {
  return (
    <Loading fullscreen label={caption}>
      <div className="blueprint" aria-hidden="true">
        <svg viewBox="-555 -438 1110 876" fill="none" stroke="currentColor">
          <g className="draft-guides">
            <g strokeDasharray="4 4">
              <circle cy="-43" r="260" />
              <circle cy="-43" r="130" />
              <path d="M-225 -326V245M225 -326V245M0 -260V264M-264 222L262 -304M264 222L-262 -304" />
            </g>
            <path d="M-555 -260H555M-555 -127H555M-555 -64H555M-555 -1H555M-555 132H555M-555 142H555" />
            <g className="diagonals">
              <path d="M-555 -550L555 422M-555 -562L555 410M-555 -538L555 434" />
              <path d="M555 -550L-555 422M555 -562L-555 410M555 -538L-555 434" />
            </g>
          </g>
          <path
            className="draft-mark"
            pathLength="1"
            d="M0 -197L-71 -260H-225V-127L-154 -64L-225 -1V132H-71L0 69L71 132H225V-1L154 -64L225 -127V-260H71Z"
          />
          <path className="draft-axis" d="M-84 -64H84" />
        </svg>
        <div className="draft-caption" data-text={caption}>
          <span className="resolved" />
          <span className="scramble" />
        </div>
      </div>
    </Loading>
  )
}

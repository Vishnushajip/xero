import { useId, useRef, useState } from 'react'
import { TextField } from './Fields'

type Props = {
  label: string
  min: number
  max: number
  step?: number
  value: number
  onChange: (value: number) => void
  format?: (value: number) => string
  openEnd?: boolean
}
export function RangeField({
  label,
  min,
  max,
  step = 1,
  value,
  onChange,
  format = String,
  openEnd,
}: Props) {
  const id = useId()
  const [editing, setEditing] = useState(false)
  const cancelled = useRef(false)
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div className="range">
      <label htmlFor={id}>{label}</label>
      {editing ? (
        <TextField
          autoFocus
          label={label + ' (exact value)'}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          step={step}
          defaultValue={value}
          onFocus={(e) => e.currentTarget.select()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === 'Escape') {
              e.preventDefault()
              cancelled.current = e.key === 'Escape'
              e.currentTarget.blur()
              document.getElementById(id)?.focus()
            }
          }}
          onBlur={(e) => {
            const input = e.target.valueAsNumber
            if (!cancelled.current && Number.isFinite(input)) {
              onChange(Math.max(min, Math.min(max, min + Math.round((input - min) / step) * step)))
            }
            setEditing(false)
          }}
        />
      ) : (
        <button
          type="button"
          className="range-value"
          aria-label={'Edit ' + format(value)}
          title="Type a value"
          onClick={() => {
            cancelled.current = false
            setEditing(true)
          }}
        >
          <strong>{format(value)}</strong>
        </button>
      )}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={format(value)}
        onChange={(e) => onChange(e.target.valueAsNumber)}
        style={{
          backgroundImage: `linear-gradient(to right,var(--orange) ${pct}%,#d8d8d8 ${pct}%)`,
        }}
      />
      <div className="limits" aria-hidden="true">
        <span>{format(min)}</span>
        <span>
          {format(max)}
          {openEnd && '+'}
        </span>
      </div>
    </div>
  )
}

import { useId, type ComponentProps, type ReactNode } from 'react'

type Label = { label: string; error?: string; hint?: string }

function useField({ error, hint }: Label, id?: string) {
  const uid = useId()
  const name = id ?? uid
  return {
    id: name,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error || hint ? name + '-help' : undefined,
  }
}

function Field({ label, id, error, hint, children }: Label & { id: string; children: ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {(error || hint) && (
        <small id={id + '-help'} role={error ? 'alert' : undefined}>
          {error || hint}
        </small>
      )}
    </div>
  )
}

export function TextField({ label, hint, error, ...props }: Label & ComponentProps<'input'>) {
  const field = useField({ label, hint, error }, props.id)
  return (
    <Field label={label} error={error} hint={hint} id={field.id}>
      <input type="text" {...props} {...field} />
    </Field>
  )
}

type DropdownProps = Label &
  Omit<ComponentProps<'select'>, 'children'> & {
    options: readonly { value: string; label: string; disabled?: boolean }[]
  }

export function Dropdown({ label, hint, error, options, ...props }: DropdownProps) {
  const field = useField({ label, hint, error }, props.id)
  return (
    <Field label={label} error={error} hint={hint} id={field.id}>
      <select {...props} {...field}>
        {options.map((item) => (
          <option key={item.value} value={item.value} disabled={item.disabled}>
            {item.label}
          </option>
        ))}
      </select>
    </Field>
  )
}

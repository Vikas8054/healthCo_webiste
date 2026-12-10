import { useId, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { passwordStrength } from './validation';

interface ShellProps {
  id: string;
  label: ReactNode;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}

/** Label, control and error message, wired together for screen readers. */
function FieldShell({ id, label, error, hint, optional, className = '', children }: ShellProps) {
  return (
    <div className={`su-field ${error ? 'su-invalid' : ''} ${className}`}>
      <label htmlFor={id} className="su-label">
        {label} {optional && <span className="su-optional">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p className="su-hint">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="su-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  label: ReactNode;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
};

export function TextField({ label, error, hint, optional, className, ...input }: TextFieldProps) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} optional={optional} className={className}>
      <input id={id} className="su-input" aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...input} />
    </FieldShell>
  );
}

export interface Option {
  value: string;
  label: string;
}

interface SelectFieldProps {
  label: ReactNode;
  value: string;
  options: Option[];
  placeholder: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  disabled?: boolean;
  optional?: boolean;
  className?: string;
}

export function SelectField({ label, value, options, placeholder, onChange, onBlur, error, disabled, optional, className }: SelectFieldProps) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error} optional={optional} className={className}>
      <select
        id={id}
        className="su-input su-select"
        value={value}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

const STRENGTH_TEXT = ['', 'Keep going: use at least 8 characters', 'Good password', 'Strong password'];

type PasswordFieldProps = Omit<TextFieldProps, 'type' | 'hint' | 'optional' | 'value'> & { value: string };

/** Password input with a show/hide toggle and a strength meter. */
export function PasswordField({ label, error, className, value, ...input }: PasswordFieldProps) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const strength = passwordStrength(value);

  return (
    <FieldShell id={id} label={label} error={error} className={className}>
      <div className="su-password">
        <input
          id={id}
          className="su-input"
          type={visible ? 'text' : 'password'}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...input}
        />
        <button type="button" className="su-password-toggle" onClick={() => setVisible((v) => !v)} aria-label={visible ? 'Hide password' : 'Show password'}>
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      {strength > 0 && (
        <>
          <div className="su-meter" data-strength={strength} aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <p className="su-hint">{STRENGTH_TEXT[strength]}</p>
        </>
      )}
    </FieldShell>
  );
}

interface SegmentedProps<T extends string> {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}

/** Two or three mutually exclusive choices shown as a pill toggle. */
export function Segmented<T extends string>({ label, value, options, onChange }: SegmentedProps<T>) {
  return (
    <div className="su-segmented" role="group" aria-label={label}>
      {options.map((option) => (
        <button key={option.value} type="button" aria-pressed={option.value === value} onClick={() => onChange(option.value)}>
          {option.label}
        </button>
      ))}
    </div>
  );
}

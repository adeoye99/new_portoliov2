import React, { ChangeEvent } from 'react';

interface BaseProps {
  id: string;
  label: string;
  name: string;
  value: string;
  placeholder?: string;
  error?: string;
}

interface InputFieldProps extends BaseProps {
  multiline?: false;
  type?: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

interface TextAreaFieldProps extends BaseProps {
  multiline: true;
  rows?: number;
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
}

type FormFieldProps = InputFieldProps | TextAreaFieldProps;

export function FormField(props: FormFieldProps) {
  const { id, label, name, value, placeholder, error } = props;

  const baseClass = `w-full rounded-lg border surface-primary px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-accent ${
    error ? 'border-red-500' : 'border-subtle hover:border-accent/60'
  }`;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
      >
        {label}
      </label>

      {props.multiline ? (
        <textarea
          id={id}
          name={name}
          value={value}
          rows={props.rows ?? 4}
          placeholder={placeholder}
          onChange={props.onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${baseClass} resize-y`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={props.type ?? 'text'}
          value={value}
          placeholder={placeholder}
          onChange={props.onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={baseClass}
        />
      )}

      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

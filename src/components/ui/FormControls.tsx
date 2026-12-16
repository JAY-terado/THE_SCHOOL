import React from 'react';
import { AlertCircle } from 'lucide-react';

interface BaseFieldProps {
  id: string;
  label: string;
  required?: boolean;
  optionalHint?: string;
  error?: string;
  touched?: boolean;
  isValid?: boolean;
  surface?: 'white' | 'cream';
  rightMeta?: React.ReactNode;
}

const getControlStateClasses = (
  hasError: boolean,
  isValid: boolean,
  surface: 'white' | 'cream' = 'white'
) => {
  const bgBase = surface === 'cream' ? 'bg-cream-light' : 'bg-white';
  if (hasError) {
    return 'border-rose-500 focus:border-rose-600 focus:ring-2 focus:ring-rose-500/20 bg-rose-50/30 text-charcoal';
  }
  if (isValid) {
    return 'border-emerald-600 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15 bg-emerald-50/15 text-charcoal';
  }
  return `${bgBase} border-bordercream focus:border-teal focus:ring-2 focus:ring-teal/15 text-charcoal`;
};

const FieldLabel: React.FC<{
  htmlFor: string;
  label: string;
  required?: boolean;
  optionalHint?: string;
  rightMeta?: React.ReactNode;
}> = ({ htmlFor, label, required, optionalHint, rightMeta }) => (
  <div className="flex items-center justify-between gap-2">
    <label htmlFor={htmlFor} className="block text-xs font-semibold text-navy">
      {label}
      {required && (
        <span className="text-rose-600 ml-0.5" aria-hidden="true">
          *
        </span>
      )}
      {optionalHint && (
        <span className="text-muted font-normal ml-1">({optionalHint})</span>
      )}
    </label>
    {rightMeta}
  </div>
);

const FieldError: React.FC<{ id: string; error?: string; show: boolean }> = ({
  id,
  error,
  show,
}) => {
  if (!show || !error) return null;
  return (
    <p
      id={`${id}-error`}
      role="alert"
      className="text-xs text-rose-700 font-medium flex items-center gap-1.5 mt-1"
    >
      <AlertCircle size={13} className="shrink-0" aria-hidden="true" />
      <span>{error}</span>
    </p>
  );
};

export interface FormInputProps
  extends BaseFieldProps,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'id'> {}

export const FormInput: React.FC<FormInputProps> = ({
  id,
  label,
  required,
  optionalHint,
  error,
  touched,
  isValid,
  surface = 'white',
  rightMeta,
  className = '',
  ...rest
}) => {
  const showError = Boolean(touched && error);
  return (
    <div className="space-y-1.5">
      <FieldLabel
        htmlFor={id}
        label={label}
        required={required}
        optionalHint={optionalHint}
        rightMeta={rightMeta}
      />
      <input
        id={id}
        aria-required={required}
        aria-invalid={showError}
        aria-describedby={showError ? `${id}-error` : undefined}
        className={`w-full border px-3.5 py-2.5 text-sm sm:text-xs rounded-control focus:outline-none transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-muted/60 ${getControlStateClasses(
          showError,
          Boolean(isValid),
          surface
        )} ${className}`}
        {...rest}
      />
      <FieldError id={id} error={error} show={showError} />
    </div>
  );
};

export interface FormSelectProps
  extends BaseFieldProps,
    Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'id'> {
  children: React.ReactNode;
}

export const FormSelect: React.FC<FormSelectProps> = ({
  id,
  label,
  required,
  optionalHint,
  error,
  touched,
  isValid,
  surface = 'white',
  rightMeta,
  className = '',
  children,
  ...rest
}) => {
  const showError = Boolean(touched && error);
  return (
    <div className="space-y-1.5">
      <FieldLabel
        htmlFor={id}
        label={label}
        required={required}
        optionalHint={optionalHint}
        rightMeta={rightMeta}
      />
      <select
        id={id}
        aria-required={required}
        aria-invalid={showError}
        aria-describedby={showError ? `${id}-error` : undefined}
        className={`w-full border px-3.5 py-2.5 text-sm sm:text-xs rounded-control focus:outline-none transition-[border-color,box-shadow,background-color] duration-150 cursor-pointer ${getControlStateClasses(
          showError,
          Boolean(isValid),
          surface
        )} ${className}`}
        {...rest}
      >
        {children}
      </select>
      <FieldError id={id} error={error} show={showError} />
    </div>
  );
};

export interface FormTextareaProps
  extends BaseFieldProps,
    Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {}

export const FormTextarea: React.FC<FormTextareaProps> = ({
  id,
  label,
  required,
  optionalHint,
  error,
  touched,
  isValid,
  surface = 'white',
  rightMeta,
  className = '',
  ...rest
}) => {
  const showError = Boolean(touched && error);
  return (
    <div className="space-y-1.5">
      <FieldLabel
        htmlFor={id}
        label={label}
        required={required}
        optionalHint={optionalHint}
        rightMeta={rightMeta}
      />
      <textarea
        id={id}
        aria-required={required}
        aria-invalid={showError}
        aria-describedby={showError ? `${id}-error` : undefined}
        className={`w-full border px-3.5 py-2.5 text-sm sm:text-xs rounded-control focus:outline-none transition-[border-color,box-shadow,background-color] duration-150 resize-y placeholder:text-muted/60 ${getControlStateClasses(
          showError,
          Boolean(isValid),
          surface
        )} ${className}`}
        {...rest}
      />
      <FieldError id={id} error={error} show={showError} />
    </div>
  );
};

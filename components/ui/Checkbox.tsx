'use client';
import { cn } from '@/utils/cn';
import React from 'react';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  indeterminate?: boolean;
  label?: string;
  description?: string;
  error?: string | null;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, indeterminate, label, description, error, ...props }, ref) => {
    const internalRef = React.useRef<HTMLInputElement | null>(null);
    React.useEffect(() => {
      if (internalRef.current && typeof indeterminate === 'boolean') {
        internalRef.current.indeterminate = !props.checked && indeterminate;
        if (indeterminate) internalRef.current.setAttribute('data-indeterminate', 'true');
        else internalRef.current.removeAttribute('data-indeterminate');
      }
    }, [indeterminate, props.checked]);

    const setRefs = (el: HTMLInputElement | null) => {
      internalRef.current = el;
      if (typeof ref === 'function') ref(el);
      else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = el;
    };

    return (
      <label className={cn('flex items-start gap-2 cursor-pointer select-none', className)}>
        <input
          ref={setRefs}
          type="checkbox"
          className="checkbox mt-0.5"
          {...props}
          aria-invalid={!!error}
        />
        <span className="flex flex-col text-sm leading-snug">
          {label && (
            <span className={cn('font-medium', props.disabled && 'text-muted')}>{label}</span>
          )}
          {description && <span className="text-xs text-muted">{description}</span>}
          {error && <span className="text-xs text-red-600 dark:text-red-400">{error}</span>}
        </span>
      </label>
    );
  },
);
Checkbox.displayName = 'Checkbox';

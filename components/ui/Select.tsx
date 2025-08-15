import { cn } from '@/utils/cn';
import React from 'react';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  description?: string;
  error?: string | null;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, description, error, children, ...props }, ref) => {
    const id = props.id || props.name;
    return (
      <div className={cn('form-field', className)}>
        {label && (
          <label htmlFor={id} className={cn('form-label', props.disabled && 'form-label-disabled')}>
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={id}
          className={cn('select', error && 'border-red-600 dark:border-red-500')}
          aria-invalid={!!error}
          aria-describedby={description ? `${id}-desc` : error ? `${id}-err` : undefined}
          {...props}
        >
          {children}
        </select>
        {description && !error && (
          <p id={`${id}-desc`} className="form-description">
            {description}
          </p>
        )}
        {error && (
          <p id={`${id}-err`} className="form-error text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
      </div>
    );
  },
);
Select.displayName = 'Select';

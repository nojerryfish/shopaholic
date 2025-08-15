import { cn } from '@/utils/cn';
import React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string | null;
  label?: string;
  description?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, label, description, ...props }, ref) => {
    const id = props.id || props.name;
    return (
      <div className={cn('form-field', className)}>
        {label && (
          <label htmlFor={id} className={cn('form-label', props.disabled && 'form-label-disabled')}>
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={id}
          className={cn('textarea', error && 'textarea-error')}
          aria-invalid={!!error}
          aria-describedby={description ? `${id}-desc` : error ? `${id}-err` : undefined}
          {...props}
        />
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
Textarea.displayName = 'Textarea';

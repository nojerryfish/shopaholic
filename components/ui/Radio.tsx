import { cn } from '@/utils/cn';
import React from 'react';

export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ className, label, description, ...props }, ref) => {
    return (
      <label className={cn('flex items-start gap-2 cursor-pointer select-none', className)}>
        <input ref={ref} type="radio" className="radio mt-0.5" {...props} />
        <span className="flex flex-col text-sm leading-snug">
          {label && (
            <span className={cn('font-medium', props.disabled && 'text-muted')}>{label}</span>
          )}
          {description && <span className="text-xs text-muted">{description}</span>}
        </span>
      </label>
    );
  },
);
Radio.displayName = 'Radio';

import { cn } from '@/utils/cn';
import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = ({
  variant = 'default',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) => {
  const variantClass: Record<string, string> = {
    default: 'btn',
    primary: 'btn btn-primary',
    outline: 'btn btn-outline',
    ghost: 'btn btn-ghost',
    danger: 'btn btn-danger',
  };
  const sizeClass: Record<string, string> = {
    sm: 'btn-sm',
    md: '',
    lg: 'btn-lg',
  };
  return (
    <button className={cn(variantClass[variant], sizeClass[size], className)} {...props}>
      {children}
    </button>
  );
};

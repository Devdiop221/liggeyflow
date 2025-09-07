import React from 'react';
import { View } from 'react-native';
import type { CardProps } from './Card.types';

const StyledView = (View);

export function Card({
  variant = 'default',
  padding = true,
  children,
  className = '',
  ...props
}: CardProps) {
  const variantClasses = {
    default: 'bg-white rounded-xl',
    elevated: 'bg-white rounded-xl shadow-card',
    outlined: 'bg-white rounded-xl border border-neutral-200',
    glass: 'glass rounded-xl',
  };

  const finalClasses = [variantClasses[variant], padding && 'p-4', className]
    .filter(Boolean)
    .join(' ');

  return (
    <StyledView className={finalClasses} {...props}>
      {children}
    </StyledView>
  );
}

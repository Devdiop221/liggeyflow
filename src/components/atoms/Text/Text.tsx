import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import type { TextVariant, TextWeight, TextColor } from './Text.types';

const StyledText = (RNText);

interface TextProps extends RNTextProps {
  variant?: TextVariant;
  weight?: TextWeight;
  color?: TextColor;
  center?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function Text({
  variant = 'body',
  weight = 'regular',
  color = 'primary',
  center = false,
  className = '',
  children,
  ...props
}: TextProps) {
  const variantClasses = {
    h1: 'text-3xl leading-tight',
    h2: 'text-2xl leading-tight',
    h3: 'text-xl leading-snug',
    h4: 'text-lg leading-normal',
    body: 'text-base leading-relaxed',
    caption: 'text-sm leading-normal',
    overline: 'text-xs leading-normal uppercase tracking-wide',
  };

  const weightClasses = {
    light: 'font-app-light',
    regular: 'font-app-regular',
    medium: 'font-app-medium',
    semibold: 'font-app-semibold',
    bold: 'font-app-bold',
    black: 'font-app-black',
  };

  const colorClasses = {
    primary: 'text-neutral-900',
    secondary: 'text-neutral-600',
    success: 'text-success-600',
    warning: 'text-warning-600',
    error: 'text-error-600',
    muted: 'text-neutral-400',
    white: 'text-white',
    black: 'text-black',
    neutral: 'text-neutral-500',
    dark: 'text-neutral-800',
    light: 'text-neutral-300',
    'neutral-400': 'text-neutral-400',
  };

  const finalClasses = [
    variantClasses[variant],
    weightClasses[weight],
    colorClasses[color],
    center && 'text-center',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <StyledText className={finalClasses} {...props}>
      {children}
    </StyledText>
  );
}

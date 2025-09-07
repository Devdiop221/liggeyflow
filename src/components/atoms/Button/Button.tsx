import React from 'react';
import { Pressable, ActivityIndicator, View } from 'react-native';
import { Text } from '../Text';
import type { ButtonProps } from './Button.types';

const StyledPressable = (Pressable);
const StyledView = (View);

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  testID,
  className = '',
  ...props
}: ButtonProps) {
  const baseClasses = [
    'rounded-xl',
    'items-center',
    'justify-center',
    'flex-row',
    'interactive',
    fullWidth && 'w-full',
  ]
    .filter(Boolean)
    .join(' ');

  const variantClasses = {
    primary: 'bg-liggey-500 shadow-button active:bg-liggey-600',
    secondary: 'bg-neutral-200 border border-neutral-300 active:bg-neutral-300',
    ghost: 'bg-transparent active:bg-neutral-100',
    destructive: 'bg-error-500 shadow-button active:bg-error-600',
    outline: 'bg-transparent border-2 border-liggey-500 active:bg-liggey-50',
  };

  const sizeClasses = {
    sm: 'px-3 py-2 min-h-[36px]',
    md: 'px-5 py-3 min-h-[44px]',
    lg: 'px-6 py-4 min-h-[52px]',
    xl: 'px-8 py-5 min-h-[60px]',
  };

  const textVariants = {
    primary: 'text-white font-app-semibold',
    secondary: 'text-neutral-700 font-app-medium',
    ghost: 'text-liggey-500 font-app-medium',
    destructive: 'text-white font-app-semibold',
    outline: 'text-liggey-500 font-app-semibold',
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
  };

  const disabledClasses = disabled || loading ? 'opacity-50' : '';

  const finalClasses = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    disabledClasses,
    className,
  ].join(' ');

  const getSpinnerColor = () => {
    switch (variant) {
      case 'secondary':
      case 'outline':
        return '#374151';
      case 'ghost':
        return '#3b82f6';
      default:
        return 'white';
    }
  };

  const handlePress = (event: any) => {
    if (!disabled && !loading && props.onPress) {
      props.onPress(event);
    }
  };

  return (
    <StyledPressable
      className={finalClasses}
      onPress={handlePress}
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
      {...props}>
      {leftIcon && !loading && <StyledView className="mr-2">{leftIcon}</StyledView>}

      {loading && <ActivityIndicator size="small" color={getSpinnerColor()} className="mr-2" />}

      {typeof children === 'string' ? (
        <Text className={`${textVariants[variant]} ${textSizes[size]}`}>{children}</Text>
      ) : (
        children
      )}

      {rightIcon && !loading && <StyledView className="ml-2">{rightIcon}</StyledView>}
    </StyledPressable>
  );
}

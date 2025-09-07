import React, { useState, forwardRef } from 'react';
import { TextInput, View } from 'react-native';
import { Text } from '../Text';
import type { InputProps } from './Input.types';

const StyledTextInput = (TextInput);
const StyledView = (View);

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      placeholder,
      value,
      onChangeText,
      error,
      disabled = false,
      multiline = false,
      leftIcon,
      rightIcon,
      variant = 'outlined',
      size = 'md',
      className = '',
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);

    const variantClasses = {
      default: 'border-neutral-300 bg-transparent',
      filled: 'border-transparent bg-neutral-100',
      outlined: 'border-neutral-300 bg-white',
    };

    const stateClasses = {
      normal: variantClasses[variant],
      focused:
        variant === 'outlined'
          ? 'border-liggey-500 bg-white shadow-focus'
          : 'border-liggey-500 bg-liggey-50',
      error: 'border-error-500 bg-error-50',
      disabled: 'border-neutral-200 bg-neutral-50',
    };

    const sizeClasses = {
      sm: multiline ? 'py-2 px-3 min-h-[36px]' : 'py-2 px-3 h-[36px]',
      md: multiline ? 'py-3 px-4 min-h-[44px]' : 'py-3 px-4 h-[44px]',
      lg: multiline ? 'py-4 px-5 min-h-[52px]' : 'py-4 px-5 h-[52px]',
    };

    const textSizes = {
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg',
    };

    const getCurrentStateClass = () => {
      if (disabled) return stateClasses.disabled;
      if (error) return stateClasses.error;
      if (isFocused) return stateClasses.focused;
      return stateClasses.normal;
    };

    const inputClasses = [
      'border rounded-xl font-app-regular transition-all duration-200',
      getCurrentStateClass(),
      sizeClasses[size],
      textSizes[size],
      leftIcon && 'pl-12',
      rightIcon && 'pr-12',
      disabled && 'text-neutral-400',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <StyledView className="w-full">
        {label && (
          <Text variant="caption" weight="medium" color="secondary" className="mb-2">
            {label}
          </Text>
        )}

        <StyledView className="relative">
          {leftIcon && (
            <StyledView className="absolute left-4 top-1/2 z-10 -translate-y-1/2">
              {leftIcon}
            </StyledView>
          )}

          <StyledTextInput
            ref={ref}
            className={inputClasses}
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            editable={!disabled}
            multiline={multiline}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholderTextColor="#9CA3AF"
            {...props}
          />

          {rightIcon && (
            <StyledView className="absolute right-4 top-1/2 z-10 -translate-y-1/2">
              {rightIcon}
            </StyledView>
          )}
        </StyledView>

        {error && (
          <Text variant="caption" color="error" className="mt-1">
            {error}
          </Text>
        )}
      </StyledView>
    );
  }
);

Input.displayName = 'Input';

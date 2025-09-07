import React from 'react';
import { View } from 'react-native';
import { Input } from '../../atoms/Input';
import { Text } from '../../atoms/Text';
import type { FormFieldProps } from './FormField.types';

const StyledView = (View);

export function FormField({
  label,
  helperText,
  required = false,
  error,
  className = '',
  ...inputProps
}: FormFieldProps) {
  const labelText = required ? `${label} *` : label;

  return (
    <StyledView className={`w-full ${className}`}>
      <Text variant="caption" weight="medium" color="secondary" className="mb-2">
        {labelText}
      </Text>

      <Input error={error} {...inputProps} />

      {helperText && !error && (
        <Text variant="caption" color="muted" className="mt-1">
          {helperText}
        </Text>
      )}
    </StyledView>
  );
}

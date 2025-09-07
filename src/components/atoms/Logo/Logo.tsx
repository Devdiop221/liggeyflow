import React from 'react';
import { View } from 'react-native';
import { Text } from '../Text';
import type { LogoProps } from './Logo.types';

const StyledView = (View);

export function Logo({ size = 'md', variant = 'full', className = '' }: LogoProps) {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-12',
    lg: 'h-16',
    xl: 'h-24',
  };

  const textSizes = {
    sm: { main: 'text-lg', sub: 'text-xs' },
    md: { main: 'text-2xl', sub: 'text-sm' },
    lg: { main: 'text-3xl', sub: 'text-base' },
    xl: { main: 'text-5xl', sub: 'text-xl' },
  };

  const iconSizes = {
    sm: 'text-sm',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-4xl',
  };

  if (variant === 'text') {
    return (
      <StyledView className={`flex-row items-baseline ${className}`}>
        <Text weight="bold" className={`text-liggey-500 ${textSizes[size].main}`}>
          Liggey
        </Text>
        <Text weight="medium" className={`text-flow-500 ${textSizes[size].sub} ml-1`}>
          Flow
        </Text>
      </StyledView>
    );
  }

  if (variant === 'icon') {
    return (
      <StyledView
        className={`${sizeClasses[size]} aspect-square rounded-2xl gradient-liggey center ${className}`}>
        <Text weight="bold" className={`text-white ${iconSizes[size]}`}>
          LF
        </Text>
      </StyledView>
    );
  }

  return (
    <StyledView className={`flex-row items-center ${className}`}>
      <StyledView
        className={`${sizeClasses[size]} mr-3 aspect-square rounded-2xl gradient-liggey center`}>
        <Text weight="bold" className={`text-white ${iconSizes[size]}`}>
          LF
        </Text>
      </StyledView>
      <StyledView>
        <Text weight="bold" className={`text-liggey-500 ${textSizes[size].main} leading-none`}>
          Liggey
        </Text>
        <Text weight="medium" className={`text-flow-500 ${textSizes[size].sub} -mt-1 leading-none`}>
          Flow
        </Text>
      </StyledView>
    </StyledView>
  );
}

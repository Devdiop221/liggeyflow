import React from 'react';
import { View, Text as RNText } from 'react-native';
import type { IconProps } from './Icon.types';

const StyledView = (View);
const StyledText = (RNText);

// Mapping simple des icônes en emoji/symboles
const iconMap = {
  home: '🏠',
  focus: '🎯',
  stats: '📊',
  profile: '👤',
  play: '▶️',
  pause: '⏸️',
  stop: '⏹️',
  settings: '⚙️',
  check: '✓',
  close: '✕',
  'arrow-left': '←',
  'arrow-right': '→',
  plus: '+',
  minus: '−',
  eye: '👁️',
  'eye-off': '🙈',
  mail: '📧',
  lock: '🔒',
  timer: '⏱️',
  trophy: '🏆',
  fire: '🔥',
  target: '🎯',
};

export function Icon({ name, size = 'md', color, className = '' }: IconProps) {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
  };

  const finalClasses = [sizeClasses[size], className].filter(Boolean).join(' ');

  return (
    <StyledView className="items-center justify-center">
      <StyledText className={finalClasses} style={color ? { color } : undefined}>
        {iconMap[name] || '?'}
      </StyledText>
    </StyledView>
  );
}

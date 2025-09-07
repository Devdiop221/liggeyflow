import React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '../../atoms/Text';
import { Icon } from '../../atoms/Icon';
import { Card } from '../Card';
import type { SessionCardProps } from './SessionCard.types';

const StyledPressable = (Pressable);
const StyledView = (View);

export function SessionCard({
  title,
  duration,
  type,
  completed = false,
  onPress,
  className = '',
}: SessionCardProps) {
  const typeConfig = {
    focus: {
      icon: 'focus' as const,
      color: 'bg-liggey-100 text-liggey-600',
      bgColor: 'bg-liggey-50',
    },
    break: {
      icon: 'timer' as const,
      color: 'bg-success-100 text-success-600',
      bgColor: 'bg-success-50',
    },
  };

  const config = typeConfig[type];
  const formattedDuration = `${duration} min`;

  const content = (
    <StyledView
      className={`${config.bgColor} border border-opacity-20 ${completed ? 'opacity-60' : ''}`}>
      <StyledView className="flex-row items-center justify-between">
        <StyledView className="flex-1">
          <StyledView className="mb-2 flex-row items-center">
            <StyledView className={`h-8 w-8 rounded-full ${config.color} mr-3 center`}>
              <Icon name={config.icon} size="sm" />
            </StyledView>
            <Text variant="body" weight="medium">
              {title}
            </Text>
          </StyledView>

          <Text variant="caption" color="secondary">
            {formattedDuration}
          </Text>
        </StyledView>

        {completed && (
          <StyledView className="h-6 w-6 rounded-full bg-success-500 center">
            <Icon name="check" size="xs" color="white" />
          </StyledView>
        )}
      </StyledView>
    </StyledView>
  );

  if (onPress) {
    return (
      <StyledPressable onPress={onPress} className={`interactive ${className}`}>
        <Card variant="outlined" className="overflow-hidden">
          {content}
        </Card>
      </StyledPressable>
    );
  }

  return (
    <Card variant="outlined" className={`overflow-hidden ${className}`}>
      {content}
    </Card>
  );
}

import React from 'react';
import { View } from 'react-native';
import { Text, Button, Icon } from '~/components';

const StyledView = (View);

interface ErrorScreenProps {
  error: Error;
  onRetry?: () => void;
}

export function ErrorScreen({ error, onRetry }: ErrorScreenProps) {
  return (
    <StyledView className="flex-1 bg-white center px-6">
      <StyledView className="w-20 h-20 bg-error-100 rounded-full center mb-6">
        <Icon name="close" size="xl" color="#ef4444" />
      </StyledView>

      <Text variant="h3" weight="bold" center className="mb-3">
        Une erreur est survenue
      </Text>

      <Text variant="body" color="secondary" center className="mb-8 max-w-sm">
        {error.message || 'Quelque chose s\'est mal passé. Veuillez réessayer.'}
      </Text>

      {onRetry && (
        <Button
          variant="primary"
          size="lg"
          onPress={onRetry}
          className="mb-4"
        >
          Réessayer
        </Button>
      )}
    </StyledView>
  );
}

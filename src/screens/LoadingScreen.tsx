import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Logo, Text} from '~/components';

const StyledView = (View);

export function LoadingScreen() {
  return (
    <StyledView>
      <Logo size="lg" variant="full" className="mb-8" />
      <ActivityIndicator size="large" color="#3b82f6" />
      <Text
      variant="body"
      color="secondary"
      className="mt-4"
      >
        Chargement...
      </Text>
    </StyledView>
  )
}
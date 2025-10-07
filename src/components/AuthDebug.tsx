import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from './';
import { useAuth } from '../hooks/useAuth';

const StyledView = (View);

export function AuthDebug() {
  const { user, userProfile, isLoading, isAuthenticated, error } = useAuth();

  // Only show in development
  if (__DEV__ === false) return null;

  return (
    <StyledView style={styles.container}>
      <Text style={styles.title}>🔍 Auth Debug</Text>
      <Text style={styles.text}>User: {user ? user.email : 'null'}</Text>
      <Text style={styles.text}>Profile: {userProfile ? 'loaded' : 'null'}</Text>
      <Text style={styles.text}>Loading: {isLoading ? 'true' : 'false'}</Text>
      <Text style={styles.text}>Authenticated: {isAuthenticated ? 'true' : 'false'}</Text>
      {error && <Text style={styles.error}>Error: {error}</Text>}
    </StyledView>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 100,
    left: 10,
    right: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 10,
    borderRadius: 8,
    zIndex: 9999,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
  },
  text: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#ffffff',
    marginBottom: 4,
  },
  error: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#ef4444',
    marginBottom: 4,
  },
});
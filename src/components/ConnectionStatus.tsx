import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Icon } from './';
import { ConnectivityService } from '../services/connectivity';

const StyledView = (View);

export function ConnectionStatus() {
  const [isOnline, setIsOnline] = useState(ConnectivityService.getConnectionStatus());
  const [showStatus, setShowStatus] = useState(false);

  useEffect(() => {
    const unsubscribe = ConnectivityService.addListener((online) => {
      setIsOnline(online);
      setShowStatus(true);

      // Hide status after 3 seconds if online
      if (online) {
        setTimeout(() => setShowStatus(false), 3000);
      }
    });

    return unsubscribe;
  }, []);

  if (!showStatus) return null;

  return (
    <StyledView style={[
      styles.container,
      { backgroundColor: isOnline ? '#10b981' : '#ef4444' }
    ]}>
      <Icon
        name={isOnline ? 'wifi' : 'wifi-off'}
        size="sm"
        color="#ffffff"
      />
      <Text style={styles.text}>
        {isOnline ? 'Back online' : 'Working offline'}
      </Text>
    </StyledView>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    zIndex: 1000,
  },
  text: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    fontWeight: '500',
    color: '#ffffff',
    marginLeft: 8,
  },
});
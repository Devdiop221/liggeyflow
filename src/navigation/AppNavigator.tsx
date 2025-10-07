import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged } from 'firebase/auth';

// Navigation
import { AuthNavigator } from './AuthNavigator';
import { TabNavigator } from './TabNavigator';

// Stores
import { useAuthStore } from '../stores/authStore';
import { AuthService } from '../services/firebase/auth';
import { auth } from '../services/firebase';
import { UsersApi } from '../services/api/users';

// Components
import { LoadingScreen } from '../screens/LoadingScreen';

// Modals
import { SessionSetupModal } from '~/screens/modals/SessionSetupModal';
import { SettingsModal } from '~/screens/modals/SettingsModal';

// Types
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const { user, setUser, setUserProfile, isLoading } = useAuthStore();
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        setUser(firebaseUser);
        if (firebaseUser) {
          const profile = await UsersApi.getProfile();
          setUserProfile(profile);
        } else {
          setUserProfile(null);
        }
      } catch (e) {
        setUserProfile(null);
      } finally {
        setIsInitializing(false);
      }
    });

    return () => unsubscribe();
  }, [setUser, setUserProfile]);

  // Show loading screen during initialization or when auth store is loading
  if (isInitializing || isLoading) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          // Authenticated Stack
          <>
            <Stack.Screen name="Main" component={TabNavigator} />
            <Stack.Screen
              name="SessionSetup"
              component={SessionSetupModal}
              options={{
                presentation: 'modal',
                headerShown: true,
                title: 'Nouvelle Session',
                headerStyle: { backgroundColor: '#f8fafc' },
                animation: 'slide_from_bottom',
              }}
            />
            <Stack.Screen
              name="Settings"
              component={SettingsModal}
              options={{
                presentation: 'modal',
                headerShown: true,
                title: 'Paramètres',
                headerStyle: { backgroundColor: '#f8fafc' },
                animation: 'slide_from_bottom',
              }}
            />
          </>
        ) : (
          // Unauthenticated Stack
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

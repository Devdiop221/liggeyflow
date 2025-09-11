import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

// Screens
import {HomeScreen} from '../screens/tabs/HomeScreen';
import {FocusScreen} from '../screens/tabs/FocusScreen';
import {StatsScreen} from '../screens/tabs/StatsScreen';
import {ProfileScreen} from '../screens/tabs/ProfilScreen';

// Components avec Lucide
import { Text, Icon } from '../components';

// Types
import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();
const StyledView = (View);
const StyledPressable = (Pressable);

interface TabIconProps {
  name: string;
  focused: boolean;
}

function TabIcon({ name, focused }: TabIconProps) {
  const iconMap = {
    Home: 'home',
    Focus: 'focus', // Target icon de Lucide
    Stats: 'stats', // BarChart3 icon de Lucide
    Profile: 'profile', // User icon de Lucide
  } as const;

  return (
    <Icon
      name={iconMap[name as keyof typeof iconMap]}
      size="md"
      color={focused ? '#ffffff' : '#9ca3af'}
      strokeWidth={focused ? 2.5 : 2}
    />
  );
}

function ModernTabBar({ state, descriptors, navigation }: any) {
  return (
    <StyledView className="safe-area-bottom">
      {/* Container avec effet glassmorphism */}
      <BlurView
        intensity={80}
        tint="light"
        style={{
          marginHorizontal: 16,
          marginBottom: 16,
          borderRadius: 24,
          overflow: 'hidden',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
        }}>
        <StyledView className="flex-row py-2">
          {state.routes.map((route: any, index: number) => {
            const { options } = descriptors[route.key];
            const label = options.tabBarLabel || route.name;
            const isFocused = state.index === index;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            return (
              <StyledView key={route.name} className="flex-1 items-center">
                <StyledPressable onPress={onPress} className="min-w-[60px] items-center px-4 py-3">
                  {isFocused ? (
                    <LinearGradient
                      colors={['#8b5cf6', '#a78bfa']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={{
                        borderRadius: 16,
                        paddingVertical: 8,
                        paddingHorizontal: 16,
                        alignItems: 'center',
                        shadowColor: '#8b5cf6',
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.3,
                        shadowRadius: 8,
                        elevation: 5,
                      }}>
                      <TabIcon name={route.name} focused={isFocused} />
                      <Text variant="caption" weight="semibold" color="white" className="mt-1">
                        {label}
                      </Text>
                    </LinearGradient>
                  ) : (
                    <>
                      <TabIcon name={route.name} focused={isFocused} />
                      <Text variant="caption" weight="regular" color="muted" className="mt-1">
                        {label}
                      </Text>
                    </>
                  )}
                </StyledPressable>
              </StyledView>
            );
          })}
        </StyledView>
      </BlurView>
    </StyledView>
  );
}

export function TabNavigator() {
  return (
    <Tab.Navigator
      tabBar={(props) => <ModernTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}>
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'Accueil' }} />
      <Tab.Screen name="Focus" component={FocusScreen} options={{ tabBarLabel: 'Focus' }} />
      <Tab.Screen name="Stats" component={StatsScreen} options={{ tabBarLabel: 'Stats' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarLabel: 'Profil' }} />
    </Tab.Navigator>
  );
}

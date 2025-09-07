import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Pressable } from 'react-native';

// Screens
import { HomeScreen } from '../screens/tabs/HomeScreen';
import { FocusScreen } from '../screens/tabs/FocusScreen';
import { StatsScreen } from '../screens/tabs/StatsScreen';
import { ProfileScreen } from '../screens/tabs/ProfileScreen';

// Components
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
    Focus: 'focus',
    Stats: 'stats',
    Profile: 'profile'
  } as const;

  return (
    <Icon
      name={iconMap[name as keyof typeof iconMap]}
      size="md"
      color={focused ? '#3b82f6' : '#6b7280'}
    />
  );
}

function CustomTabBar({ state, descriptors, navigation }: any) {
  return (
    <StyledView className="safe-area-bottom">
      <StyledView className="flex-row bg-white border-t border-neutral-200 px-2 py-1">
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
            <StyledView
              key={route.name}
              className="flex-1 items-center"
            >
              <StyledPressable
                onPress={onPress}
                className={`items-center py-2 px-3 rounded-xl min-w-[60px] ${
                  isFocused ? 'bg-liggey-50' : 'bg-transparent'
                }`}
              >
                <TabIcon name={route.name} focused={isFocused} />
                <Text
                  variant="caption"
                  weight={isFocused ? 'medium' : 'regular'}
                  color={isFocused ? 'primary' : 'secondary'}
                  className="mt-1"
                >
                  {label}
                </Text>
              </StyledPressable>
            </StyledView>
          );
        })}
      </StyledView>
    </StyledView>
  );
}

export function TabNavigator() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarLabel: 'Accueil' }}
      />
      <Tab.Screen
        name="Focus"
        component={FocusScreen}
        options={{ tabBarLabel: 'Focus' }}
      />
      <Tab.Screen
        name="Stats"
        component={StatsScreen}
        options={{ tabBarLabel: 'Stats' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarLabel: 'Profil' }}
      />
    </Tab.Navigator>
  );
}

import React, { useState } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Text, Button, Card, Icon, Input } from '../../components';
import { useFocusSession } from '../../hooks/useFocusSession';
import { useUserStore } from '../../stores/userStore';
import { SESSION_CATEGORIES } from '../../utils/constants';

const StyledView = (View);
const StyledScrollView = (ScrollView);
const StyledKeyboardAvoidingView = (KeyboardAvoidingView);

interface RouteParams {
  type: 'focus' | 'break';
  duration?: number;
}

export function SessionSetupModal() {
  const navigation = useNavigation();
  const route = useRoute();
  const { type, duration: initialDuration } = route.params as RouteParams;
  const { startFocusSession, startBreakSession } = useFocusSession();
  const { preferences } = useUserStore();

  const [selectedDuration, setSelectedDuration] = useState(
    initialDuration ||
      (type === 'focus' ? preferences.focusDuration : preferences.shortBreakDuration)
  );
  const [selectedCategory, setSelectedCategory] = useState(SESSION_CATEGORIES[0].id);
  const [customDuration, setCustomDuration] = useState('');
  const [showCustomDuration, setShowCustomDuration] = useState(false);

  const predefinedDurations = type === 'focus' ? [15, 25, 30, 45, 60, 90] : [5, 10, 15, 20];

  const handleStartSession = () => {
    const finalDuration = showCustomDuration ? parseInt(customDuration) : selectedDuration;

    if (finalDuration < 1 || finalDuration > 180) {
      return;
    }

    if (type === 'focus') {
      startFocusSession(finalDuration, selectedCategory);
    } else {
      startBreakSession(finalDuration >= 15);
    }

    navigation.goBack();
    navigation.navigate('Focus');
  };

  const sessionConfig = {
    focus: {
      title: 'Nouvelle session Focus',
      subtitle: 'Choisis ta durée et ta catégorie',
      icon: '🎯',
      color: 'text-liggey-500',
      bgColor: 'bg-liggey-500',
    },
    break: {
      title: 'Nouvelle pause',
      subtitle: 'Prends le temps de te reposer',
      icon: '☕',
      color: 'text-success-500',
      bgColor: 'bg-success-500',
    },
  };

  const config = sessionConfig[type];

  return (
    <StyledView className="flex-1 bg-neutral-50">
      <StyledKeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <StyledScrollView className="flex-1 p-6" showsVerticalScrollIndicator={false}>
          {/* Header */}
          <StyledView className="py-6 center">
            <StyledView className={`h-16 w-16 ${config.bgColor} mb-4 rounded-2xl center`}>
              <Text className="text-3xl">{config.icon}</Text>
            </StyledView>

            <Text variant="h3" weight="bold" center className={config.color}>
              {config.title}
            </Text>
            <Text variant="body" color="secondary" center>
              {config.subtitle}
            </Text>
          </StyledView>

          {/* Duration Selection */}
          <StyledView className="mb-6">
            <Text variant="h4" weight="bold" className="mb-4">
              Durée de la session
            </Text>

            <StyledView className="mb-4 flex-row flex-wrap gap-3">
              {predefinedDurations.map((duration) => (
                <Button
                  key={duration}
                  variant={
                    selectedDuration === duration && !showCustomDuration ? 'primary' : 'secondary'
                  }
                  size="md"
                  onPress={() => {
                    setSelectedDuration(duration);
                    setShowCustomDuration(false);
                  }}
                  className="min-w-[80px] flex-1">
                  {duration} min
                </Button>
              ))}
            </StyledView>

            <Button
              variant={showCustomDuration ? 'primary' : 'ghost'}
              size="sm"
              onPress={() => setShowCustomDuration(!showCustomDuration)}
              leftIcon={<Icon name="plus" size="sm" />}>
              Durée personnalisée
            </Button>

            {showCustomDuration && (
              <Card variant="outlined" className="mt-3 p-4">
                <Input
                  placeholder="Durée en minutes (1-180)"
                  value={customDuration}
                  onChangeText={setCustomDuration}
                  keyboardType="number-pad"
                  maxLength={3}
                />
              </Card>
            )}
          </StyledView>

          {/* Category Selection (Focus only) */}
          {type === 'focus' && (
            <StyledView className="mb-6">
              <Text variant="h4" weight="bold" className="mb-4">
                Catégorie
              </Text>

              <StyledView className="space-y-2">
                {SESSION_CATEGORIES.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? 'primary' : 'secondary'}
                    size="md"
                    onPress={() => setSelectedCategory(category.id)}
                    className="justify-start">
                    <StyledView className="flex-row items-center">
                      <Text className="mr-3 text-lg">{category.icon}</Text>
                      <Text
                        variant="body"
                        weight="medium"
                        color={selectedCategory === category.id ? 'white' : 'primary'}>
                        {category.label}
                      </Text>
                    </StyledView>
                  </Button>
                ))}
              </StyledView>
            </StyledView>
          )}

          {/* Session Preview */}
          <Card variant="elevated" className="mb-6 p-6">
            <Text variant="caption" color="secondary" center className="mb-2">
              Résumé de ta session
            </Text>

            <Text variant="h2" weight="bold" center className={config.color}>
              {showCustomDuration ? customDuration || '0' : selectedDuration} minutes
            </Text>

            {type === 'focus' && (
              <Text variant="caption" color="secondary" center className="mt-1">
                Catégorie : {SESSION_CATEGORIES.find((c) => c.id === selectedCategory)?.label}
              </Text>
            )}
          </Card>
        </StyledScrollView>

        {/* Bottom Actions */}
        <StyledView className="border-t border-neutral-200 bg-white px-6 pb-6 pt-2">
          <StyledView className="flex-row space-x-3">
            <Button
              variant="ghost"
              size="lg"
              onPress={() => navigation.goBack()}
              className="flex-1">
              Annuler
            </Button>

            <Button
              variant="primary"
              size="lg"
              onPress={handleStartSession}
              disabled={showCustomDuration && (!customDuration || parseInt(customDuration) < 1)}
              className="flex-1">
              Démarrer
            </Button>
          </StyledView>
        </StyledView>
      </StyledKeyboardAvoidingView>
    </StyledView>
  );
}

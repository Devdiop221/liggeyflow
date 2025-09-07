import React, { useState } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Logo, Text, Button, Icon, Card } from '~/components';

const StyledView = (View);
const StyledScrollView = (ScrollView);
const StyledPressable = (Pressable);

const onboardingSteps = [
  {
    id: 1,
    title: 'Focus Intelligent',
    description: 'Sessions personnalisées par IA qui s\'adaptent à ton rythme et tes habitudes',
    icon: '🎯',
    gradient: 'from-liggey-500 to-liggey-600'
  },
  {
    id: 2,
    title: 'Analytics Détaillés',
    description: 'Insights précis sur ta productivité avec graphiques et tendances',
    icon: '📊',
    gradient: 'from-flow-500 to-flow-600'
  },
  {
    id: 3,
    title: 'Gamification',
    description: 'Défis quotidiens, badges et récompenses pour rester motivé',
    icon: '🏆',
    gradient: 'from-success-500 to-success-600'
  }
];

export function OnboardingScreen() {
  const navigation = useNavigation();
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigation.navigate('Login');
    }
  };

  const handleSkip = () => {
    navigation.navigate('Login');
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentData = onboardingSteps[currentStep];

  return (
    <StyledView className="flex-1 bg-white">
      <StyledView className="safe-area-top" />

      {/* Header */}
      <StyledView className="flex-row justify-between items-center px-6 py-4">
        <Logo size="md" variant="icon" />
        <StyledPressable onPress={handleSkip}>
          <Text variant="body" color="secondary" weight="medium">
            Passer
          </Text>
        </StyledPressable>
      </StyledView>

      <StyledScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <StyledView className="px-6 py-8">

          {/* Progress Indicator */}
          <StyledView className="flex-row space-x-2 center mb-12">
            {onboardingSteps.map((_, index) => (
              <StyledView
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index === currentStep ? 'bg-liggey-500' : 'bg-neutral-300'
                }`}
              />
            ))}
          </StyledView>

          {/* Main Content */}
          <StyledView className="center mb-12">
            <StyledView className={`w-32 h-32 rounded-3xl center mb-8 bg-gradient-to-br ${currentData.gradient}`}>
              <Text variant="h1" className="text-white">
                {currentData.icon}
              </Text>
            </StyledView>

            <Text variant="h2" weight="bold" center className="mb-4">
              {currentData.title}
            </Text>

            <Text
              variant="body"
              color="secondary"
              center
              className="max-w-sm leading-relaxed"
            >
              {currentData.description}
            </Text>
          </StyledView>

          {/* Features Preview */}
          <StyledView className="space-y-4 mb-8">
            {currentStep === 0 && (
              <Card variant="elevated" className="p-4">
                <StyledView className="flex-row items-center">
                  <StyledView className="w-10 h-10 bg-liggey-100 rounded-xl center mr-3">
                    <Icon name="timer" size="sm" />
                  </StyledView>
                  <StyledView className="flex-1">
                    <Text variant="body" weight="medium">
                      Sessions adaptatives
                    </Text>
                    <Text variant="caption" color="secondary">
                      25 min → 30 min selon ta performance
                    </Text>
                  </StyledView>
                </StyledView>
              </Card>
            )}

            {currentStep === 1 && (
              <Card variant="elevated" className="p-4">
                <StyledView className="flex-row items-center justify-between">
                  <StyledView className="flex-1">
                    <Text variant="body" weight="medium" className="mb-1">
                      Temps de focus aujourd'hui
                    </Text>
                    <Text variant="h3" weight="bold" color="primary">
                      2h 45min
                    </Text>
                  </StyledView>
                  <StyledView className="w-16 h-16 bg-success-100 rounded-xl center">
                    <Text variant="body" color="success">
                      +15%
                    </Text>
                  </StyledView>
                </StyledView>
              </Card>
            )}

            {currentStep === 2 && (
              <Card variant="elevated" className="p-4">
                <StyledView className="flex-row items-center justify-between">
                  <StyledView>
                    <Text variant="body" weight="medium">
                      Série actuelle
                    </Text>
                    <Text variant="caption" color="secondary">
                      7 jours consécutifs
                    </Text>
                  </StyledView>
                  <StyledView className="flex-row items-center">
                    <Text variant="h3" weight="bold" className="mr-2">
                      🔥 7
                    </Text>
                  </StyledView>
                </StyledView>
              </Card>
            )}
          </StyledView>
        </StyledView>
      </StyledScrollView>

      {/* Bottom Navigation */}
      <StyledView className="px-6 py-6 safe-area-bottom">
        <StyledView className="flex-row items-center space-x-4">
          {currentStep > 0 && (
            <Button
              variant="ghost"
              size="lg"
              onPress={handlePrevious}
              leftIcon={<Icon name="arrow-left" size="sm" />}
              className="flex-1"
            >
              Précédent
            </Button>
          )}

          <Button
            variant="primary"
            size="lg"
            onPress={handleNext}
            rightIcon={<Icon name="arrow-right" size="sm" />}
            className="flex-1"
          >
            {currentStep === onboardingSteps.length - 1 ? 'Commencer' : 'Suivant'}
          </Button>
        </StyledView>
      </StyledView>
    </StyledView>
  );
}

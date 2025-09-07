import React, { useState } from 'react';
import { View, Pressable, Alert, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button, Card, Icon, FormField } from '~/components';
import { useFocusSession } from '~/hooks/useFocusSession';
import { useTimer } from '~/hooks/useTimer';

const StyledView = (View);
const StyledPressable = (Pressable);

export function FocusScreen() {
  const navigation = useNavigation();
  const {
    currentSession,
    pauseSession,
    resumeSession,
    completeSession,
    cancelSession,
    canStartSession,
    startFocusSession,
    startBreakSession
  } = useFocusSession();

  const {
    isRunning,
    isPaused,
    formattedTime,
    progress,
    sessionType
  } = useTimer();

  const [notes, setNotes] = useState('');
  const [showNotes, setShowNotes] = useState(false);

  const handlePlayPause = () => {
    if (isRunning) {
      pauseSession();
    } else {
      resumeSession();
    }
  };

  const handleComplete = () => {
    Alert.alert(
      'Terminer la session ?',
      'Es-tu sûr de vouloir terminer cette session maintenant ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Terminer',
          onPress: () => completeSession(notes),
          style: 'default'
        }
      ]
    );
  };

  const handleCancel = () => {
    Alert.alert(
      'Annuler la session ?',
      'Cette action ne peut pas être annulée.',
      [
        { text: 'Continuer', style: 'cancel' },
        {
          text: 'Annuler',
          onPress: cancelSession,
          style: 'destructive'
        }
      ]
    );
  };

  const handleStartNewSession = () => {
    navigation.navigate('SessionSetup', { type: 'focus' });
  };

  if (!currentSession) {
    return (
      <StyledView className="flex-1 bg-neutral-50">
        <StyledView className="safe-area-top" />

        <StyledView className="flex-1 center px-6">
          <StyledView className="w-32 h-32 bg-liggey-100 rounded-full center mb-8">
            <Icon name="focus" size="xl" color="#3b82f6" />
          </StyledView>

          <Text variant="h2" weight="bold" center className="mb-4">
            Prêt à te concentrer ?
          </Text>

          <Text variant="body" color="secondary" center className="mb-8 max-w-sm">
            Démarre une nouvelle session de focus pour booster ta productivité.
          </Text>

          <StyledView className="w-full space-y-3">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onPress={handleStartNewSession}
              leftIcon={<Icon name="focus" size="md" />}
            >
              Démarrer une session
            </Button>

            <Button
              variant="secondary"
              size="lg"
              fullWidth
              onPress={() => startBreakSession()}
              leftIcon={<Icon name="timer" size="md" />}
            >
              Prendre une pause
            </Button>
          </StyledView>
        </StyledView>

        <StyledView className="safe-area-bottom" />
      </StyledView>
    );
  }

  const sessionConfig = {
    focus: {
      title: 'Session Focus',
      subtitle: 'Concentre-toi sur ta tâche',
      color: 'text-liggey-500',
      bgColor: 'bg-liggey-500',
      lightBg: 'bg-liggey-50',
      icon: '🎯'
    },
    break: {
      title: 'Pause',
      subtitle: 'Repose-toi un moment',
      color: 'text-success-500',
      bgColor: 'bg-success-500',
      lightBg: 'bg-success-50',
      icon: '☕'
    }
  };

  const config = sessionConfig[sessionType || 'focus'];

  return (
    <StyledView className={`flex-1 ${config.lightBg}`}>
      <StyledView className="safe-area-top" />

      {/* Header */}
      <StyledView className="px-6 py-6">
        <StyledView className="flex-row items-center justify-between">
          <StyledView>
            <Text variant="caption" color="secondary" weight="medium">
              {config.subtitle}
            </Text>
            <Text variant="h3" weight="bold" className={config.color}>
              {config.title}
            </Text>
          </StyledView>

          <StyledView className="flex-row items-center space-x-2">
            <StyledView className={`w-3 h-3 rounded-full ${
              isRunning ? 'bg-success-500' : isPaused ? 'bg-warning-500' : 'bg-neutral-400'
            }`} />
            <Text variant="caption" color="secondary">
              {isRunning ? 'En cours' : isPaused ? 'En pause' : 'Arrêté'}
            </Text>
          </StyledView>
        </StyledView>
      </StyledView>

      {/* Timer Circle */}
      <StyledView className="flex-1 center px-6">
        <StyledView className="relative">
          {/* Progress Ring (simplified version) */}
          <StyledView className="w-80 h-80 rounded-full border-8 border-neutral-200 center">
            <StyledView className="absolute w-80 h-80 rounded-full">
              <StyledView
                className={`absolute top-0 left-0 w-80 h-80 rounded-full border-8 ${config.bgColor} border-opacity-100`}
                style={{
                  transform: [{ rotate: `${(progress * 3.6) - 90}deg` }]
                }}
              />
            </StyledView>

            <StyledView className="center">
              <Text variant="caption" color="secondary" className="mb-2">
                {config.icon}
              </Text>
              <Text
                variant="h1"
                weight="bold"
                className={`${config.color} text-6xl mb-2`}
              >
                {formattedTime}
              </Text>
              <Text variant="caption" color="secondary">
                {Math.round(progress)}% terminé
              </Text>
            </StyledView>
          </StyledView>
        </StyledView>
      </StyledView>

      {/* Controls */}
      <StyledView className="px-6 pb-6">
        <StyledView className="flex-row items-center justify-center space-x-6 mb-6">
          {/* Cancel Button */}
          <StyledPressable
            onPress={handleCancel}
            className="w-16 h-16 bg-neutral-200 rounded-full center"
          >
            <Icon name="stop" size="lg" color="#6b7280" />
          </StyledPressable>

          {/* Play/Pause Button */}
          <StyledPressable
            onPress={handlePlayPause}
            className={`w-20 h-20 ${config.bgColor} rounded-full center shadow-lg`}
          >
            <Icon
              name={isRunning ? 'pause' : 'play'}
              size="xl"
              color="white"
            />
          </StyledPressable>

          {/* Complete Button */}
          <StyledPressable
            onPress={handleComplete}
            className="w-16 h-16 bg-success-200 rounded-full center"
          >
            <Icon name="check" size="lg" color="#10b981" />
          </StyledPressable>
        </StyledView>

        {/* Session Info */}
        <Card variant="elevated" className="p-4">
          <StyledView className="flex-row items-center justify-between">
            <StyledView>
              <Text variant="caption" color="secondary">
                Durée totale
              </Text>
              <Text variant="body" weight="medium">
                {Math.floor(currentSession.duration / 60)} minutes
              </Text>
            </StyledView>

            <StyledView>
              <Text variant="caption" color="secondary">
                Temps écoulé
              </Text>
              <Text variant="body" weight="medium">
                {Math.floor((currentSession.duration - parseInt(formattedTime.split(':')[0]) * 60 - parseInt(formattedTime.split(':')[1])) / 60)} min
              </Text>
            </StyledView>

            <Button
              variant="ghost"
              size="sm"
              onPress={() => setShowNotes(!showNotes)}
              leftIcon={<Icon name="plus" size="sm" />}
            >
              Notes
            </Button>
          </StyledView>
        </Card>

        {/* Notes Section */}
        {showNotes && (
          <Card variant="outlined" className="p-4 mt-3">
            <Text variant="caption" weight="medium" className="mb-2">
              Notes de session
            </Text>
            <TextInput
              className="min-h-[80px] text-base text-neutral-900"
              placeholder="Ajouter des notes sur cette session..."
              value={notes}
              onChangeText={setNotes}
              multiline
              textAlignVertical="top"
            />
          </Card>
        )}
      </StyledView>

      <StyledView className="safe-area-bottom" />
    </StyledView>
  );
}

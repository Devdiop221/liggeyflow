import React, { useEffect } from 'react';
import { View, ScrollView, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button, Card, SessionCard, Icon } from '~/components';
import { useAuth } from '~/hooks/useAuth';
import { useFocusSession } from '~/hooks/useFocusSession';
import { useTimer } from '~/hooks/useTimer';
import { getMotivationalMessage } from '~/utils/helpers';

const StyledView = (View);
const StyledScrollView = (ScrollView);

export function HomeScreen() {
  const navigation = useNavigation();
  const { displayName } = useAuth();
  const {
    dailyGoal,
    completedToday,
    remainingSessions,
    isGoalReached,
    todaySessions,
    loadUserSessions
  } = useFocusSession();
  const { currentSession, isRunning, formattedTime, progress } = useTimer();

  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    loadUserSessions();
  }, []);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await loadUserSessions();
    setRefreshing(false);
  }, []);

  const motivationalMessage = getMotivationalMessage(completedToday, dailyGoal);

  const handleStartFocus = () => {
    navigation.navigate('SessionSetup', { type: 'focus' });
  };

  const handleGoToFocus = () => {
    navigation.navigate('Focus');
  };

  return (
    <StyledView className="flex-1 bg-neutral-50">
      <StyledView className="safe-area-top" />

      <StyledScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <StyledView className="px-6 py-6">
          <Text variant="body" color="secondary">
            Bonjour,
          </Text>
          <Text variant="h2" weight="bold" className="mb-2">
            {displayName} 👋
          </Text>
          <Text variant="body" color="secondary">
            {motivationalMessage}
          </Text>
        </StyledView>

        {/* Current Session */}
        {currentSession && (
          <StyledView className="px-6 mb-6">
            <Card variant="elevated" className="p-6">
              <StyledView className="center">
                <StyledView className="flex-row items-center mb-4">
                  <StyledView className={`w-3 h-3 rounded-full mr-2 ${
                    isRunning ? 'bg-success-500' : 'bg-warning-500'
                  }`} />
                  <Text variant="caption" color="secondary" weight="medium">
                    {currentSession.type === 'focus' ? 'Session Focus' : 'Pause'} en cours
                  </Text>
                </StyledView>

                <Text variant="h1" weight="bold" className="mb-2">
                  {formattedTime}
                </Text>

                <StyledView className="w-full bg-neutral-200 rounded-full h-2 mb-4">
                  <StyledView
                    className="bg-liggey-500 rounded-full h-2"
                    style={{ width: `${progress}%` }}
                  />
                </StyledView>

                <Button
                  variant="primary"
                  size="md"
                  onPress={handleGoToFocus}
                >
                  Voir la session
                </Button>
              </StyledView>
            </Card>
          </StyledView>
        )}

        {/* Daily Progress */}
        <StyledView className="px-6 mb-6">
          <Text variant="h4" weight="bold" className="mb-4">
            Objectif du jour
          </Text>

          <Card variant="elevated" className="p-6">
            <StyledView className="flex-row items-center justify-between mb-4">
              <StyledView>
                <Text variant="h3" weight="bold">
                  {completedToday}/{dailyGoal}
                </Text>
                <Text variant="caption" color="secondary">
                  sessions complétées
                </Text>
              </StyledView>

              <StyledView className="w-16 h-16 center">
                {isGoalReached ? (
                  <Text variant="h2">🏆</Text>
                ) : (
                  <StyledView className="w-12 h-12 bg-liggey-100 rounded-full center">
                    <Text variant="h4" color="primary" weight="bold">
                      {remainingSessions}
                    </Text>
                  </StyledView>
                )}
              </StyledView>
            </StyledView>

            <StyledView className="w-full bg-neutral-200 rounded-full h-3 mb-4">
              <StyledView
                className="bg-gradient-to-r from-liggey-500 to-flow-500 rounded-full h-3"
                style={{ width: `${Math.min((completedToday / dailyGoal) * 100, 100)}%` }}
              />
            </StyledView>

            {!isGoalReached && (
              <Text variant="caption" color="secondary" center>
                Plus que {remainingSessions} session{remainingSessions > 1 ? 's' : ''} pour atteindre ton objectif !
              </Text>
            )}
          </Card>
        </StyledView>

        {/* Quick Actions */}
        {!currentSession && (
          <StyledView className="px-6 mb-6">
            <Text variant="h4" weight="bold" className="mb-4">
              Actions rapides
            </Text>

            <StyledView className="flex-row space-x-3">
              <Button
                variant="primary"
                size="lg"
                onPress={handleStartFocus}
                leftIcon={<Icon name="focus" size="md" />}
                className="flex-1"
              >
                Démarrer Focus
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onPress={() => navigation.navigate('Stats')}
                leftIcon={<Icon name="stats" size="md" />}
                className="flex-1"
              >
                Voir Stats
              </Button>
            </StyledView>
          </StyledView>
        )}

        {/* Recent Sessions */}
        <StyledView className="px-6 mb-6">
          <StyledView className="flex-row items-center justify-between mb-4">
            <Text variant="h4" weight="bold">
              Sessions récentes
            </Text>
            <Button
              variant="ghost"
              size="sm"
              onPress={() => navigation.navigate('Stats')}
            >
              <Text variant="caption" color="primary">
                Voir tout
              </Text>
            </Button>
          </StyledView>

          {todaySessions.length > 0 ? (
            <StyledView className="space-y-3">
              {todaySessions.slice(0, 3).map((session, index) => (
                <SessionCard
                  key={`${session.id}-${index}`}
                  title={session.type === 'focus' ? 'Session Focus' : 'Pause'}
                  duration={Math.floor(session.duration / 60)}
                  type={session.type}
                  completed={session.completed}
                />
              ))}
            </StyledView>
          ) : (
            <Card variant="outlined" className="p-6">
              <StyledView className="center">
                <Text variant="body" color="secondary" center>
                  Aucune session aujourd'hui.{'\n'}
                  Prêt à commencer ?
                </Text>
                <Button
                  variant="primary"
                  size="md"
                  onPress={handleStartFocus}
                  className="mt-4"
                >
                  Démarrer maintenant
                </Button>
              </StyledView>
            </Card>
          )}
        </StyledView>
      </StyledScrollView>

      <StyledView className="safe-area-bottom" />
    </StyledView>
  );
}

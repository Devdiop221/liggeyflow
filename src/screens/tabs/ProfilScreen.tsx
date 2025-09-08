import React, { useState } from 'react';
import { View, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button, Card, Icon, Logo } from '../../components';
import { useAuth } from '../../hooks/useAuth';
import { useFocusSession } from '../../hooks/useFocusSession';

const StyledView = (View);
const StyledScrollView = (ScrollView);

export function ProfileScreen() {
  const navigation = useNavigation();
  const { user, displayName, email, signOut } = useAuth();
  const { completedToday, dailyGoal, todaySessions } = useFocusSession();

  // Calculate user stats
  const totalFocusSessions = todaySessions.filter((s) => s.type === 'focus' && s.completed).length;
  const totalFocusTime = todaySessions.reduce(
    (acc, session) =>
      session.type === 'focus' && session.completed
        ? acc + (session.actualDuration || session.duration)
        : acc,
    0
  );

  const handleSignOut = () => {
    Alert.alert('Déconnexion', 'Êtes-vous sûr de vouloir vous déconnecter ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Déconnexion', onPress: signOut, style: 'destructive' },
    ]);
  };

  const StatItem = ({ icon, label, value, color = 'text-liggey-500' }) => (
    <StyledView className="flex-1 items-center py-4">
      <Text className={`text-2xl ${color} mb-1`}>{icon}</Text>
      <Text variant="h3" weight="bold" className={color}>
        {value}
      </Text>
      <Text variant="caption" color="secondary" center>
        {label}
      </Text>
    </StyledView>
  );

  return (
    <StyledView className="flex-1 bg-neutral-50">
      <StyledView className="safe-area-top" />

      <StyledScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header Profile */}
        <StyledView className="bg-white px-6 py-8">
          <StyledView className="items-center">
            <StyledView className="mb-4 h-24 w-24 rounded-full bg-gradient-to-br from-liggey-500 to-flow-500 center">
              <Text className="font-app-bold text-4xl text-white">
                {displayName.charAt(0).toUpperCase()}
              </Text>
            </StyledView>

            <Text variant="h2" weight="bold" center className="mb-1">
              {displayName}
            </Text>

            <Text variant="body" color="secondary" center>
              {email}
            </Text>

            <Button
              variant="ghost"
              size="sm"
              onPress={() => navigation.navigate('Settings')}
              rightIcon={<Icon name="settings" size="sm" />}
              className="mt-3">
              Modifier le profil
            </Button>
          </StyledView>
        </StyledView>

        {/* Today's Stats */}
        <StyledView className="px-6 py-6">
          <Text variant="h4" weight="bold" className="mb-4">
            Aujourd'hui
          </Text>

          <Card variant="elevated" className="p-4">
            <StyledView className="flex-row">
              <StatItem
                icon="🎯"
                label="Sessions focus"
                value={`${completedToday}/${dailyGoal}`}
                color="text-liggey-500"
              />

              <StyledView className="w-px bg-neutral-200" />

              <StatItem
                icon="⏱️"
                label="Temps focus"
                value={`${Math.floor(totalFocusTime / 60)}min`}
                color="text-flow-500"
              />

              <StyledView className="w-px bg-neutral-200" />

              <StatItem
                icon="📈"
                label="Progression"
                value={`${Math.round((completedToday / dailyGoal) * 100)}%`}
                color="text-success-500"
              />
            </StyledView>
          </Card>
        </StyledView>

        {/* Quick Actions */}
        <StyledView className="px-6 pb-6">
          <Text variant="h4" weight="bold" className="mb-4">
            Actions rapides
          </Text>

          <StyledView className="space-y-3">
            <Button
              variant="secondary"
              size="lg"
              fullWidth
              onPress={() => navigation.navigate('Stats')}
              leftIcon={<Icon name="stats" size="md" />}>
              Voir mes statistiques
            </Button>

            <Button
              variant="secondary"
              size="lg"
              fullWidth
              onPress={() => navigation.navigate('Settings')}
              leftIcon={<Icon name="settings" size="md" />}>
              Paramètres
            </Button>
          </StyledView>
        </StyledView>

        {/* Achievements Section */}
        <StyledView className="px-6 pb-6">
          <Text variant="h4" weight="bold" className="mb-4">
            Accomplissements
          </Text>

          <Card variant="elevated" className="p-6">
            <StyledView className="center">
              <StyledView className="mb-4 h-20 w-20 rounded-full bg-gradient-to-br from-success-500 to-success-600 center">
                <Text className="text-3xl">🏆</Text>
              </StyledView>

              <Text variant="h4" weight="bold" center className="mb-2">
                Série en cours
              </Text>

              <Text variant="body" color="secondary" center className="mb-4">
                Tu as complété au moins une session focus pendant{' '}
                <Text variant="body" weight="bold" color="success">
                  3 jours consécutifs
                </Text>
              </Text>

              <Button variant="ghost" size="sm" onPress={() => navigation.navigate('Stats')}>
                Voir plus de badges
              </Button>
            </StyledView>
          </Card>
        </StyledView>

        {/* App Info */}
        <StyledView className="px-6 pb-8">
          <Card variant="outlined" className="p-6">
            <StyledView className="center">
              <Logo size="sm" variant="full" className="mb-4" />

              <Text variant="caption" color="secondary" center>
                LiggeyFlow v1.0.0{'\n'}
                Développé avec ❤️ pour votre productivité
              </Text>

              <Button
                variant="destructive"
                size="md"
                onPress={handleSignOut}
                className="mt-4"
                leftIcon={<Icon name="arrow-left" size="sm" />}>
                Se déconnecter
              </Button>
            </StyledView>
          </Card>
        </StyledView>
      </StyledScrollView>

      <StyledView className="safe-area-bottom" />
    </StyledView>
  );
}

// Export par défaut pour la navigation
export default ProfileScreen;

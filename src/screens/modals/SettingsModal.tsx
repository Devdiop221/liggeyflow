import React, { useState } from 'react';
import { View, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button, Card, Icon, Input } from '../../components';
import { useAuth } from '../../hooks/useAuth';
import { useUserStore } from '../../stores/userStore';

const StyledView = (View);
const StyledScrollView = (ScrollView);

export function SettingsModal() {
  const navigation = useNavigation();
  const { signOut, displayName, email } = useAuth();
  const { preferences, updatePreferences } = useUserStore();

  const [localPreferences, setLocalPreferences] = useState(preferences);
  const [hasChanges, setHasChanges] = useState(false);

  const handlePreferenceChange = (key: string, value: any) => {
    setLocalPreferences((prev) => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const handleSaveChanges = async () => {
    try {
      updatePreferences(localPreferences);
      setHasChanges(false);
      Alert.alert('Succès', 'Préférences sauvegardées !');
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de sauvegarder les préférences');
    }
  };

  const handleSignOut = () => {
    Alert.alert('Déconnexion', 'Êtes-vous sûr de vouloir vous déconnecter ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Déconnexion',
        onPress: () => signOut(),
        style: 'destructive',
      },
    ]);
  };

  const DurationSetting = ({
    label,
    value,
    onValueChange,
    min = 1,
    max = 120,
  }: {
    label: string;
    value: number;
    onValueChange: (value: number) => void;
    min?: number;
    max?: number;
  }) => (
    <StyledView className="flex-row items-center justify-between py-3">
      <Text variant="body" weight="medium" className="flex-1">
        {label}
      </Text>
      <StyledView className="flex-row items-center space-x-2">
        <Button
          variant="ghost"
          size="sm"
          onPress={() => value > min && onValueChange(value - 1)}
          disabled={value <= min}>
          <Icon name="minus" size="sm" />
        </Button>

        <StyledView className="w-16 center">
          <Text variant="body" weight="bold">
            {value}min
          </Text>
        </StyledView>

        <Button
          variant="ghost"
          size="sm"
          onPress={() => value < max && onValueChange(value + 1)}
          disabled={value >= max}>
          <Icon name="plus" size="sm" />
        </Button>
      </StyledView>
    </StyledView>
  );

  const ToggleSetting = ({
    label,
    value,
    onValueChange,
    description,
  }: {
    label: string;
    value: boolean;
    onValueChange: (value: boolean) => void;
    description?: string;
  }) => (
    <StyledView className="py-3">
      <StyledView className="flex-row items-center justify-between">
        <StyledView className="flex-1">
          <Text variant="body" weight="medium">
            {label}
          </Text>
          {description && (
            <Text variant="caption" color="secondary">
              {description}
            </Text>
          )}
        </StyledView>

        <Button
          variant={value ? 'primary' : 'secondary'}
          size="sm"
          onPress={() => onValueChange(!value)}
          className="ml-3">
          {value ? 'Activé' : 'Désactivé'}
        </Button>
      </StyledView>
    </StyledView>
  );

  return (
    <StyledView className="flex-1 bg-neutral-50">
      <StyledScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <StyledView className="px-6 py-6">
          <Card variant="elevated" className="p-6">
            <StyledView className="mb-4 center">
              <StyledView className="mb-3 h-16 w-16 rounded-full bg-liggey-100 center">
                <Icon name="profile" size="xl" color="#3b82f6" />
              </StyledView>
              <Text variant="h4" weight="bold">
                {displayName}
              </Text>
              <Text variant="caption" color="secondary">
                {email}
              </Text>
            </StyledView>
          </Card>
        </StyledView>

        {/* Session Settings */}
        <StyledView className="mb-6 px-6">
          <Text variant="h4" weight="bold" className="mb-4">
            Paramètres des sessions
          </Text>

          <Card variant="elevated" className="p-4">
            <DurationSetting
              label="Durée Focus par défaut"
              value={localPreferences.focusDuration}
              onValueChange={(value) => handlePreferenceChange('focusDuration', value)}
              min={5}
              max={120}
            />

            <StyledView className="my-2 h-px bg-neutral-200" />

            <DurationSetting
              label="Pause courte"
              value={localPreferences.shortBreakDuration}
              onValueChange={(value) => handlePreferenceChange('shortBreakDuration', value)}
              min={1}
              max={30}
            />

            <StyledView className="my-2 h-px bg-neutral-200" />

            <DurationSetting
              label="Pause longue"
              value={localPreferences.longBreakDuration}
              onValueChange={(value) => handlePreferenceChange('longBreakDuration', value)}
              min={5}
              max={60}
            />

            <StyledView className="my-2 h-px bg-neutral-200" />

            <DurationSetting
              label="Objectif quotidien"
              value={localPreferences.dailyGoal}
              onValueChange={(value) => handlePreferenceChange('dailyGoal', value)}
              min={1}
              max={20}
            />
          </Card>
        </StyledView>

        {/* Notification Settings */}
        <StyledView className="mb-6 px-6">
          <Text variant="h4" weight="bold" className="mb-4">
            Notifications
          </Text>

          <Card variant="elevated" className="p-4">
            <ToggleSetting
              label="Rappels de session"
              value={localPreferences.notifications.sessionReminders}
              onValueChange={(value) =>
                handlePreferenceChange('notifications', {
                  ...localPreferences.notifications,
                  sessionReminders: value,
                })
              }
              description="Notifications pour démarrer/terminer les sessions"
            />

            <StyledView className="my-2 h-px bg-neutral-200" />

            <ToggleSetting
              label="Objectifs atteints"
              value={localPreferences.notifications.goalAchieved}
              onValueChange={(value) =>
                handlePreferenceChange('notifications', {
                  ...localPreferences.notifications,
                  goalAchieved: value,
                })
              }
              description="Félicitations quand tu atteins ton objectif"
            />

            <StyledView className="my-2 h-px bg-neutral-200" />

            <ToggleSetting
              label="Maintien de série"
              value={localPreferences.notifications.streakMaintenance}
              onValueChange={(value) =>
                handlePreferenceChange('notifications', {
                  ...localPreferences.notifications,
                  streakMaintenance: value,
                })
              }
              description="Rappels pour maintenir ta série"
            />
          </Card>
        </StyledView>

        {/* App Settings */}
        <StyledView className="mb-6 px-6">
          <Text variant="h4" weight="bold" className="mb-4">
            Application
          </Text>

          <Card variant="elevated" className="p-4">
            <StyledView className="py-3">
              <StyledView className="flex-row items-center justify-between">
                <Text variant="body" weight="medium">
                  Thème
                </Text>
                <StyledView className="flex-row space-x-2">
                  {['light', 'dark', 'system'].map((theme) => (
                    <Button
                      key={theme}
                      variant={localPreferences.theme === theme ? 'primary' : 'ghost'}
                      size="sm"
                      onPress={() => handlePreferenceChange('theme', theme)}>
                      {theme === 'light' ? 'Clair' : theme === 'dark' ? 'Sombre' : 'Auto'}
                    </Button>
                  ))}
                </StyledView>
              </StyledView>
            </StyledView>

            <StyledView className="my-2 h-px bg-neutral-200" />

            <StyledView className="py-3">
              <StyledView className="flex-row items-center justify-between">
                <Text variant="body" weight="medium">
                  Langue
                </Text>
                <StyledView className="flex-row space-x-2">
                  {['fr', 'en'].map((lang) => (
                    <Button
                      key={lang}
                      variant={localPreferences.language === lang ? 'primary' : 'ghost'}
                      size="sm"
                      onPress={() => handlePreferenceChange('language', lang)}>
                      {lang === 'fr' ? 'Français' : 'English'}
                    </Button>
                  ))}
                </StyledView>
              </StyledView>
            </StyledView>
          </Card>
        </StyledView>

        {/* Danger Zone */}
        <StyledView className="mb-6 px-6">
          <Text variant="h4" weight="bold" className="mb-4 text-error-600">
            Zone de danger
          </Text>

          <Card variant="outlined" className="p-4">
            <Button
              variant="destructive"
              size="lg"
              fullWidth
              onPress={handleSignOut}
              leftIcon={<Icon name="arrow-left" size="md" />}>
              Se déconnecter
            </Button>
          </Card>
        </StyledView>
      </StyledScrollView>

      {/* Save Button */}
      {hasChanges && (
        <StyledView className="border-t border-neutral-200 bg-white px-6 pb-6 pt-2">
          <Button variant="primary" size="lg" fullWidth onPress={handleSaveChanges}>
            Sauvegarder les modifications
          </Button>
        </StyledView>
      )}
    </StyledView>
  );
}

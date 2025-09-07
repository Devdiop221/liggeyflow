import React, { useState } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, FormField, Button, Card, Icon } from '~/components';
import { useAuth } from '~/hooks/useAuth';
import { validateEmail } from '~/utils/helpers';

const StyledView = (View);
const StyledScrollView = (ScrollView);
const StyledKeyboardAvoidingView = (KeyboardAvoidingView);

export function ForgotPasswordScreen() {
  const navigation = useNavigation();
  const { resetPassword, isLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isEmailSent, setIsEmailSent] = useState(false);

  const handleResetPassword = async () => {
    if (!email) {
      setEmailError('L\'email est requis');
      return;
    }

    if (!validateEmail(email)) {
      setEmailError('Email invalide');
      return;
    }

    try {
      await resetPassword(email);
      setIsEmailSent(true);
      Alert.alert(
        'Email envoyé !',
        'Un lien de réinitialisation a été envoyé à votre adresse email.',
        [{ text: 'OK' }]
      );
    } catch (err: any) {
      let errorMessage = 'Une erreur est survenue.';

      if (err.message.includes('user-not-found')) {
        errorMessage = 'Aucun compte trouvé avec cette adresse email.';
      }

      Alert.alert('Erreur', errorMessage, [{ text: 'OK' }]);
    }
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (emailError) setEmailError('');
  };

  if (isEmailSent) {
    return (
      <StyledView className="flex-1 bg-white">
        <StyledView className="safe-area-top" />

        <StyledView className="flex-1 center px-6">
          <StyledView className="w-20 h-20 bg-success-100 rounded-full center mb-6">
            <Icon name="check" size="xl" color="#10b981" />
          </StyledView>

          <Text variant="h3" weight="bold" center className="mb-4">
            Email envoyé !
          </Text>

          <Text variant="body" color="secondary" center className="mb-8 max-w-sm">
            Nous avons envoyé un lien de réinitialisation à{' '}
            <Text variant="body" weight="medium">
              {email}
            </Text>
          </Text>

          <Button
            variant="primary"
            size="lg"
            fullWidth
            onPress={() => navigation.navigate('Login')}
            className="mb-4"
          >
            Retour à la connexion
          </Button>

          <Button
            variant="ghost"
            size="md"
            onPress={() => setIsEmailSent(false)}
          >
            <Text variant="body" color="secondary">
              Renvoyer l'email
            </Text>
          </Button>
        </StyledView>

        <StyledView className="safe-area-bottom" />
      </StyledView>
    );
  }

  return (
    <StyledView className="flex-1 bg-white">
      <StyledView className="safe-area-top" />

      <StyledKeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <StyledScrollView
          className="flex-1 px-6"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <StyledView className="py-8">
            <Button
              variant="ghost"
              size="sm"
              onPress={() => navigation.goBack()}
              leftIcon={<Icon name="arrow-left" size="sm" />}
              className="self-start mb-6"
            >
              Retour
            </Button>

            <Text variant="h2" weight="bold" className="mb-3">
              Mot de passe oublié ?
            </Text>
            <Text variant="body" color="secondary">
              Pas de souci ! Nous allons t'envoyer un lien pour créer un nouveau mot de passe.
            </Text>
          </StyledView>

          {/* Reset Form */}
          <Card variant="elevated" className="p-6 mb-6">
            <FormField
              label="Email"
              placeholder="ton@email.com"
              value={email}
              onChangeText={handleEmailChange}
              error={emailError}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              leftIcon={<Icon name="mail" size="sm" color="#6b7280" />}
            />
          </Card>

          {/* Reset Button */}
          <Button
            variant="primary"
            size="lg"
            fullWidth
            loading={isLoading}
            onPress={handleResetPassword}
            className="mb-8"
          >
            Envoyer le lien
          </Button>

          {/* Help Text */}
          <Card variant="outlined" className="p-4">
            <StyledView className="flex-row items-start">
              <StyledView className="w-6 h-6 bg-liggey-100 rounded-full center mr-3 mt-1">
                <Icon name="check" size="xs" color="#3b82f6" />
              </StyledView>
              <StyledView className="flex-1">
                <Text variant="caption" color="secondary">
                  Tu recevras un email avec un lien sécurisé pour créer un nouveau mot de passe.
                  Le lien expire dans 1 heure.
                </Text>
              </StyledView>
            </StyledView>
          </Card>
        </StyledScrollView>
      </StyledKeyboardAvoidingView>

      <StyledView className="safe-area-bottom" />
    </StyledView>
  );
}

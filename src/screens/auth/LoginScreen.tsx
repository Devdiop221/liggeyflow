import React, { useState } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Logo, Text, FormField, Button, Card, Icon } from '~/components';
import { useAuth } from '~/hooks/useAuth';
import { validateEmail } from '~/utils/helpers';

const StyledView = (View);
const StyledScrollView = (ScrollView);
const StyledKeyboardAvoidingView = (KeyboardAvoidingView);

export function LoginScreen() {
  const navigation = useNavigation();
  const { signIn, isLoading, error, clearError } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.email) {
      errors.email = 'L\'email est requis';
    } else if (!validateEmail(formData.email)) {
      errors.email = 'Email invalide';
    }

    if (!formData.password) {
      errors.password = 'Le mot de passe est requis';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    try {
      clearError();
      await signIn(formData.email, formData.password);
    } catch (err: any) {
      Alert.alert(
        'Erreur de connexion',
        'Email ou mot de passe incorrect. Veuillez réessayer.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: '' }));
    }
    if (error) clearError();
  };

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
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <StyledView className="center py-8">
            <Logo size="lg" variant="full" className="mb-6" />
            <Text variant="h2" weight="bold" center className="mb-3">
              Bon retour !
            </Text>
            <Text variant="body" color="secondary" center>
              Connecte-toi pour continuer ton parcours productivité
            </Text>
          </StyledView>

          {/* Login Form */}
          <Card variant="elevated" className="p-6 mb-6">
            <StyledView className="space-y-4">
              <FormField
                label="Email"
                placeholder="ton@email.com"
                value={formData.email}
                onChangeText={(text) => handleInputChange('email', text)}
                error={formErrors.email}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                leftIcon={<Icon name="mail" size="sm" color="#6b7280" />}
              />

              <FormField
                label="Mot de passe"
                placeholder="••••••••"
                value={formData.password}
                onChangeText={(text) => handleInputChange('password', text)}
                error={formErrors.password}
                secureTextEntry={!showPassword}
                leftIcon={<Icon name="lock" size="sm" color="#6b7280" />}
                rightIcon={
                  <Button
                    variant="ghost"
                    size="sm"
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Icon
                      name={showPassword ? 'eye-off' : 'eye'}
                      size="sm"
                      color="#6b7280"
                    />
                  </Button>
                }
              />

              <Button
                variant="ghost"
                size="sm"
                onPress={() => navigation.navigate('ForgotPassword')}
                className="self-end"
              >
                <Text variant="caption" color="secondary">
                  Mot de passe oublié ?
                </Text>
              </Button>
            </StyledView>
          </Card>

          {/* Login Button */}
          <Button
            variant="primary"
            size="lg"
            fullWidth
            loading={isLoading}
            onPress={handleLogin}
            className="mb-6"
          >
            Se connecter
          </Button>

          {/* Sign Up Link */}
          <StyledView className="center">
            <Text variant="body" color="secondary" className="mb-2">
              Pas encore de compte ?
            </Text>
            <Button
              variant="ghost"
              size="md"
              onPress={() => navigation.navigate('Register')}
            >
              <Text variant="body" color="primary" weight="medium">
                Créer un compte
              </Text>
            </Button>
          </StyledView>

          {/* Divider */}
          <StyledView className="flex-row items-center my-8">
            <StyledView className="flex-1 h-px bg-neutral-200" />
            <Text variant="caption" color="secondary" className="mx-4">
              ou
            </Text>
            <StyledView className="flex-1 h-px bg-neutral-200" />
          </StyledView>

          {/* Demo Account */}
          <Card variant="outlined" className="p-4 mb-8">
            <StyledView className="center">
              <Text variant="caption" color="secondary" center className="mb-3">
                Découvrir avec un compte de démonstration
              </Text>
              <Button
                variant="outline"
                size="md"
                onPress={() => {
                  setFormData({
                    email: 'demo@liggeyflow.com',
                    password: 'demo123'
                  });
                }}
              >
                <Text variant="caption" color="primary">
                  Utiliser le compte démo
                </Text>
              </Button>
            </StyledView>
          </Card>
        </StyledScrollView>
      </StyledKeyboardAvoidingView>

      <StyledView className="safe-area-bottom" />
    </StyledView>
  );
}

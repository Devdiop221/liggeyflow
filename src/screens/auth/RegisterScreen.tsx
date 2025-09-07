import React, { useState } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Logo, Text, FormField, Button, Card, Icon } from '~/components';
import { useAuth } from '~/hooks/useAuth';
import { validateEmail, validatePassword } from '~/utils/helpers';

const StyledView = (View);
const StyledScrollView = (ScrollView);
const StyledKeyboardAvoidingView = (KeyboardAvoidingView);

export function RegisterScreen() {
  const navigation = useNavigation();
  const { signUp, isLoading, clearError } = useAuth();

  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.displayName.trim()) {
      errors.displayName = 'Le nom est requis';
    } else if (formData.displayName.trim().length < 2) {
      errors.displayName = 'Le nom doit contenir au moins 2 caractères';
    }

    if (!formData.email) {
      errors.email = 'L\'email est requis';
    } else if (!validateEmail(formData.email)) {
      errors.email = 'Email invalide';
    }

    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.isValid) {
      errors.password = passwordValidation.message!;
    }

    if (!formData.confirmPassword) {
      errors.confirmPassword = 'Confirmez votre mot de passe';
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Les mots de passe ne correspondent pas';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    try {
      clearError();
      await signUp(formData.email, formData.password, formData.displayName.trim());
    } catch (err: any) {
      let errorMessage = 'Une erreur est survenue lors de la création du compte.';

      if (err.message.includes('email-already-in-use')) {
        errorMessage = 'Cette adresse email est déjà utilisée.';
      } else if (err.message.includes('weak-password')) {
        errorMessage = 'Le mot de passe est trop faible.';
      }

      Alert.alert('Erreur d\'inscription', errorMessage, [{ text: 'OK' }]);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: '' }));
    }
    clearError();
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
          <StyledView className="center py-6">
            <Logo size="lg" variant="full" className="mb-4" />
            <Text variant="h2" weight="bold" center className="mb-3">
              Créer un compte
            </Text>
            <Text variant="body" color="secondary" center>
              Rejoins la communauté LiggeyFlow et booste ta productivité
            </Text>
          </StyledView>

          {/* Register Form */}
          <Card variant="elevated" className="p-6 mb-6">
            <StyledView className="space-y-4">
              <FormField
                label="Nom complet"
                placeholder="Ton nom complet"
                value={formData.displayName}
                onChangeText={(text) => handleInputChange('displayName', text)}
                error={formErrors.displayName}
                autoCapitalize="words"
                leftIcon={<Icon name="profile" size="sm" color="#6b7280" />}
              />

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
                helperText="Minimum 8 caractères avec majuscule, minuscule et chiffre"
              />

              <FormField
                label="Confirmer le mot de passe"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChangeText={(text) => handleInputChange('confirmPassword', text)}
                error={formErrors.confirmPassword}
                secureTextEntry={!showConfirmPassword}
                leftIcon={<Icon name="lock" size="sm" color="#6b7280" />}
                rightIcon={
                  <Button
                    variant="ghost"
                    size="sm"
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <Icon
                      name={showConfirmPassword ? 'eye-off' : 'eye'}
                      size="sm"
                      color="#6b7280"
                    />
                  </Button>
                }
              />
            </StyledView>
          </Card>

          {/* Terms & Privacy */}
          <StyledView className="mb-6">
            <Text variant="caption" color="secondary" center className="leading-relaxed">
              En créant un compte, tu acceptes nos{' '}
              <Text variant="caption" color="primary" weight="medium">
                Conditions d'utilisation
              </Text>
              {' '}et notre{' '}
              <Text variant="caption" color="primary" weight="medium">
                Politique de confidentialité
              </Text>
            </Text>
          </StyledView>

          {/* Register Button */}
          <Button
            variant="primary"
            size="lg"
            fullWidth
            loading={isLoading}
            onPress={handleRegister}
            className="mb-6"
          >
            Créer mon compte
          </Button>

          {/* Login Link */}
          <StyledView className="center mb-8">
            <Text variant="body" color="secondary" className="mb-2">
              Déjà un compte ?
            </Text>
            <Button
              variant="ghost"
              size="md"
              onPress={() => navigation.navigate('Login')}
            >
              <Text variant="body" color="primary" weight="medium">
                Se connecter
              </Text>
            </Button>
          </StyledView>
        </StyledScrollView>
      </StyledKeyboardAvoidingView>

      <StyledView className="safe-area-bottom" />
    </StyledView>
  );
}

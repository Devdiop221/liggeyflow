import React, { useState } from 'react';
import { View, Pressable, SafeAreaView, TextInput, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Text, Icon } from '../../components';
import { useAuth } from '../../hooks/useAuth';

const StyledView = (View);
const StyledPressable = (Pressable);
const StyledSafeAreaView = (SafeAreaView);
const StyledScrollView = (ScrollView);

export function RegisterScreen() {
  const navigation = useNavigation();
  const { signUp, isLoading, error } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Password strength calculation
  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[a-z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    return Math.min(strength, 100);
  };

  const passwordStrength = calculatePasswordStrength(password);

  const getPasswordStrengthColor = () => {
    if (passwordStrength < 25) return '#ef4444';
    if (passwordStrength < 50) return '#f59e0b';
    if (passwordStrength < 75) return '#eab308';
    return '#10b981';
  };

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    try {
      await signUp(fullName, email, password);
    } catch (error) {
      console.error('Registration error:', error);
    }
  };

  const handleGoogleSignUp = () => {
    console.log('Google Sign Up');
  };

  const handleFacebookSignUp = () => {
    console.log('Facebook Sign Up');
  };

  return (
    <StyledSafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <StyledScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {/* Header */}
          <StyledView style={styles.header}>
            <StyledPressable onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="arrow-left" size="md" color="#ffffff" />
            </StyledPressable>

            <Text style={styles.appName}>LiggeyFlow</Text>

            <StyledView style={styles.placeholder} />
          </StyledView>

          <StyledView style={styles.content}>
            <Text style={styles.title}>Create Account</Text>

            {/* Form */}
            <StyledView style={styles.form}>
              {/* Full Name Input */}
              <StyledView style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Full Name"
                  placeholderTextColor="rgba(255, 255, 255, 0.5)"
                  value={fullName}
                  onChangeText={setFullName}
                  autoCapitalize="words"
                />
              </StyledView>

              {/* Email Input */}
              <StyledView style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  placeholderTextColor="rgba(255, 255, 255, 0.5)"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </StyledView>

              {/* Password Input */}
              <StyledView style={styles.inputContainer}>
                <TextInput
                  style={[styles.input, styles.passwordInput]}
                  placeholder="Password"
                  placeholderTextColor="rgba(255, 255, 255, 0.5)"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                />
                <StyledPressable
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeButton}>
                  <Icon
                    name={showPassword ? 'eye-off' : 'eye'}
                    size="md"
                    color="rgba(255, 255, 255, 0.6)"
                  />
                </StyledPressable>
              </StyledView>

              {/* Confirm Password Input */}
              <StyledView style={styles.inputContainer}>
                <TextInput
                  style={[styles.input, styles.passwordInput]}
                  placeholder="Password"
                  placeholderTextColor="rgba(255, 255, 255, 0.5)"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirmPassword}
                  autoCapitalize="none"
                />
                <StyledPressable
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={styles.eyeButton}>
                  <Icon
                    name={showConfirmPassword ? 'eye-off' : 'eye'}
                    size="md"
                    color="rgba(255, 255, 255, 0.6)"
                  />
                </StyledPressable>
              </StyledView>



              {/* Terms and Privacy */}
              <StyledView style={styles.termsContainer}>
                <Text style={styles.termsText}>
                  By continuing, you agree to our <Text style={styles.termsLink}>Terms</Text>
                  {' & '}
                  <Text style={styles.termsLink}>Privacy</Text>
                </Text>
              </StyledView>

              {/* Error Message */}
              {error && (
                <StyledView style={styles.errorContainer}>
                  <Text style={styles.errorText}>{error}</Text>
                </StyledView>
              )}

              {/* Create Account Button */}
              <StyledPressable
                onPress={handleRegister}
                disabled={isLoading}
                style={styles.createAccountButton}>
                <LinearGradient
                  colors={['#8b5cf6', '#a855f7']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.createAccountGradient}>
                  <Text style={styles.createAccountText}>
                    {isLoading ? 'Creating Account...' : 'Create Account'}
                  </Text>
                </LinearGradient>
              </StyledPressable>

              {/* Divider */}
              <StyledView style={styles.dividerContainer}>
                <StyledView style={styles.dividerLine} />
                <Text style={styles.dividerText}>Or continue with</Text>
                <StyledView style={styles.dividerLine} />
              </StyledView>

              {/* Social Login Buttons */}
              <StyledView style={styles.socialButtons}>
                {/* Google Button */}
                <StyledPressable onPress={handleGoogleSignUp} style={styles.socialButton}>
                  <StyledView style={styles.socialButtonContent}>
                    <Text style={styles.googleIcon}>G</Text>
                    <Text style={styles.socialButtonText}>Google</Text>
                  </StyledView>
                </StyledPressable>

                {/* Facebook Button */}
                <StyledPressable onPress={handleFacebookSignUp} style={styles.socialButton}>
                  <StyledView style={styles.socialButtonContent}>
                    <Text style={styles.facebookIcon}>f</Text>
                    <Text style={styles.socialButtonText}>Facebook</Text>
                  </StyledView>
                </StyledPressable>
              </StyledView>

              {/* Bottom Sign In Link */}
              <StyledView style={styles.bottomContainer}>
                <Text style={styles.bottomText}>
                  Already have an account?{' '}
                  <Text
                    onPress={() => navigation.navigate('Login' as never)}
                    style={styles.signInLink}>
                    Sign In
                  </Text>
                </Text>
              </StyledView>
            </StyledView>
          </StyledView>
        </StyledScrollView>
      </KeyboardAvoidingView>
    </StyledSafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1b2e',
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
  },
  placeholder: {
    width: 40,
  },
  passwordInput: {
    paddingRight: 60, // Space for eye icon
  },
  content: {
    paddingHorizontal: 32,
    paddingTop: 20,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 32,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 10,
  },
  form: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: 20,
    position: 'relative',
  },
  input: {
    backgroundColor: 'transparent',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 18,
    fontSize: 16,
    color: '#ffffff',
    fontFamily: 'Inter-Regular',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputFlex: {
    flex: 1,
  },
  eyeButton: {
    position: 'absolute',
    right: 20,
    top: 18,
    padding: 4,
  },
  eyeText: {
    fontSize: 16,
    color: '#ffffff',
  },
  passwordStrengthContainer: {
    marginBottom: 20,
  },
  passwordStrengthLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 8,
  },
  passwordStrengthBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  passwordStrengthFill: {
    height: '100%',
    borderRadius: 2,
    transition: 'width 0.3s ease',
  },
  termsContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  termsText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    lineHeight: 20,
  },
  termsLink: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    fontWeight: '500',
    color: '#8b5cf6',
  },
  errorContainer: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  errorText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#ef4444',
    textAlign: 'center',
  },
  createAccountButton: {
    marginBottom: 32,
  },
  createAccountGradient: {
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
  },
  createAccountText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  dividerText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    marginHorizontal: 16,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
    marginBottom: 32,
  },
  socialButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  socialButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  socialButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    fontWeight: '500',
    color: '#ffffff',
    marginLeft: 8,
  },
  googleIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    fontWeight: '700',
    color: 'red',
    backgroundColor: '#ffffff',
    width: 24,
    height: 24,
    textAlign: 'center',
    lineHeight: 24,
    borderRadius: 12,
  },
  facebookIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    backgroundColor: '#1877f2',
    width: 24,
    height: 24,
    textAlign: 'center',
    lineHeight: 24,
    borderRadius: 12,
  },
  bottomContainer: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  bottomText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  signInLink: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    fontWeight: '600',
    color: '#8b5cf6',
  },
});

export default RegisterScreen;
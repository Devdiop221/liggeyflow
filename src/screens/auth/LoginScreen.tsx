import React, { useState } from 'react';
import { View, Pressable, SafeAreaView, TextInput, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Text, Icon } from '../../components';
import { useAuth } from '../../hooks/useAuth';

const StyledView = (View);
const StyledPressable = (Pressable);
const StyledSafeAreaView = (SafeAreaView);

export function LoginScreen() {
  const navigation = useNavigation();
  const { signIn, isLoading, error } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      alert('Please enter both email and password');
      return;
    }

    try {
      console.log('🔐 Attempting to sign in with:', email);
      await signIn(email, password);
      console.log('✅ Sign in successful');
    } catch (error: any) {
      console.error('❌ Login error:', error);
      // Error is already handled by the store and displayed via the error state
    }
  };

  const handleAppleSignIn = () => {
    // Implement Apple Sign In
    console.log('Apple Sign In');
  };

  const handleGoogleSignIn = () => {
    // Implement Google Sign In
    console.log('Google Sign In');
  };

  return (
    <StyledSafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        {/* Header */}
        <StyledView style={styles.header}>
          <Text style={styles.appName}>LiggeyFlow</Text>
          <Text style={styles.welcomeText}>Welcome back</Text>
        </StyledView>

        {/* Form */}
        <StyledView style={styles.form}>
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

          {/* Forgot Password */}
          <StyledPressable
            onPress={() => navigation.navigate('ForgotPassword' as never)}
            style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </StyledPressable>

          {/* Error Message */}
          {error && (
            <StyledView style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </StyledView>
          )}

          {/* Sign In Button */}
          <StyledPressable onPress={handleLogin} disabled={isLoading} style={styles.signInButton}>
            <LinearGradient
              colors={['#8b5cf6', '#a855f7']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.signInGradient}>
              <Text style={styles.signInText}>{isLoading ? 'Signing In...' : 'Sign In'}</Text>
            </LinearGradient>
          </StyledPressable>

          {/* Divider */}
          <StyledView style={styles.dividerContainer}>
            <Text style={styles.dividerText}>Or sign in with</Text>
          </StyledView>

          {/* Social Login Buttons */}
          <StyledView style={styles.socialButtons}>
            {/* Apple Button */}
            <StyledPressable onPress={handleAppleSignIn} style={styles.socialButton}>
              <StyledView style={styles.socialButtonContent}>
                <Text style={styles.appleIcon}>🍎</Text>
                <Text style={styles.socialButtonText}>Apple</Text>
              </StyledView>
            </StyledPressable>

            {/* Google Button */}
            <StyledPressable onPress={handleGoogleSignIn} style={styles.socialButton}>
              <StyledView style={styles.socialButtonContent}>
                <Text style={styles.googleIcon}>🔍</Text>
                <Text style={styles.socialButtonText}>Google</Text>
              </StyledView>
            </StyledPressable>
          </StyledView>
        </StyledView>

        {/* Bottom Sign Up Link */}
        <StyledView style={styles.bottomContainer}>
          <Text style={styles.bottomText}>
            Don't have an account?{' '}
              <Text
                onPress={() => navigation.navigate('Register' as never)}
                style={styles.signUpLink}>
                Sign Up
              </Text>
          </Text>
        </StyledView>
      </KeyboardAvoidingView>
    </StyledSafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1b2e', // Same dark background as onboarding
  },
  keyboardView: {
    flex: 1,
    paddingHorizontal: 32,
  },
  header: {
    alignItems: 'center',
    marginTop: 80,
    marginBottom: 60,
  },
  appName: {
    fontFamily: 'Inter-Bold',
    fontSize: 32,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 16,
  },
  welcomeText: {
    fontFamily: 'Inter-Medium',
    fontSize: 24,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.8)',
  },
  form: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: 20,
    position: 'relative',
  },
  input: {
    backgroundColor: 'rgba(139, 92, 246, 0.2)', // Purple with opacity
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 18,
    fontSize: 16,
    color: '#ffffff',
    fontFamily: 'Inter-Regular',
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  passwordInput: {
    paddingRight: 60, // Space for eye icon
  },
  eyeButton: {
    position: 'absolute',
    right: 20,
    top: 18,
    padding: 4,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 10,
  },
  forgotPasswordText: {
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
  signInButton: {
    marginBottom: 32,
  },
  signInGradient: {
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
  },
  signInText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  dividerContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  dividerText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  socialButton: {
    flex: 1,
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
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
  appleIcon: {
    fontSize: 20,
  },
  googleIcon: {
    fontSize: 18,
  },
  bottomContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  bottomText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  signUpLink: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    fontWeight: '600',
    color: '#8b5cf6',
  },
});

export default LoginScreen;
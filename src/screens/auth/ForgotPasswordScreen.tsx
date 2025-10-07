import React, { useState } from 'react';
import { View, Pressable, SafeAreaView, TextInput, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Text, Icon } from '../../components';
import { useAuth } from '../../hooks/useAuth';

const StyledView = (View);
const StyledPressable = (Pressable);
const StyledSafeAreaView = (SafeAreaView);

export function ForgotPasswordScreen() {
  const navigation = useNavigation();
  const { resetPassword, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [isEmailSent, setIsEmailSent] = useState(false);

  const handleResetPassword = async () => {
    try {
      await resetPassword(email);
      setIsEmailSent(true);
    } catch (error) {
      console.error('Reset password error:', error);
    }
  };

  if (isEmailSent) {
    return (
      <StyledSafeAreaView style={styles.container}>
        <StyledView style={styles.content}>
          {/* Back Button */}
          <StyledPressable
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Icon name="arrow-left" size="md" color="#ffffff" />
          </StyledPressable>

          {/* Success Content */}
          <StyledView style={styles.successContent}>
            <StyledView style={styles.successIcon}>
              <Icon name="check-circle" size="xl" color="#10b981" />
            </StyledView>

            <Text style={styles.successTitle}>Check your email</Text>

            <Text style={styles.successDescription}>
              We've sent a password reset link to{'\n'}
              <Text style={styles.emailText}>{email}</Text>
            </Text>

            <StyledPressable
              onPress={() => navigation.navigate('Login' as never)}
              style={styles.backToSignInButton}
            >
              <LinearGradient
                colors={['#8b5cf6', '#a855f7']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>Back to Sign In</Text>
              </LinearGradient>
            </StyledPressable>

            <StyledPressable
              onPress={() => setIsEmailSent(false)}
              style={styles.resendButton}
            >
              <Text style={styles.resendText}>Didn't receive the email? Resend</Text>
            </StyledPressable>
          </StyledView>
        </StyledView>
      </StyledSafeAreaView>
    );
  }

  return (
    <StyledSafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <StyledView style={styles.content}>
          {/* Back Button */}
          <StyledPressable
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Icon name="arrow-left" size="md" color="#ffffff" />
          </StyledPressable>

          {/* Main Content */}
          <StyledView style={styles.mainContent}>
            <Text style={styles.title}>Forgot Password?</Text>

            <Text style={styles.description}>
              Enter the email associated with your account and we'll send an email with instructions to reset your password.
            </Text>

            {/* Email Input */}
            <StyledView style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="rgba(255, 255, 255, 0.5)"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </StyledView>

            {/* Send Reset Link Button */}
            <StyledPressable
              onPress={handleResetPassword}
              disabled={isLoading || !email}
              style={[styles.sendButton, (!email || isLoading) && styles.disabledButton]}
            >
              <LinearGradient
                colors={['#8b5cf6', '#a855f7']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>
                  {isLoading ? 'Sending...' : 'Send Reset Link'}
                </Text>
              </LinearGradient>
            </StyledPressable>

            {/* Back to Sign In Link */}
            <StyledPressable
              onPress={() => navigation.navigate('Login' as never)}
              style={styles.backToSignInLink}
            >
              <Text style={styles.backToSignInText}>Back to Sign In</Text>
            </StyledPressable>
          </StyledView>

          {/* Help Section */}
          <StyledView style={styles.helpSection}>
            <Text style={styles.helpTitle}>Need help?</Text>
            <StyledView style={styles.helpContent}>
              <StyledView style={styles.helpIcon}>
                <Icon name="info" size="md" color="#f59e0b" />
              </StyledView>
              <Text style={styles.helpText}>
                If you don't receive an email, please check your spam folder or contact our support team.
              </Text>
            </StyledView>
          </StyledView>
        </StyledView>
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
  content: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 20,
  },
  backButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  mainContent: {
    flex: 1,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 32,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 16,
  },
  description: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 24,
    marginBottom: 40,
  },
  inputContainer: {
    marginBottom: 32,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 18,
    fontSize: 16,
    color: '#ffffff',
    fontFamily: 'Inter-Regular',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  sendButton: {
    marginBottom: 24,
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonGradient: {
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  backToSignInLink: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  backToSignInText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    fontWeight: '500',
    color: '#8b5cf6',
  },
  helpSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 40,
  },
  helpTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 12,
  },
  helpContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  helpIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  helpText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 20,
    flex: 1,
  },
  // Success state styles
  successContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  successIcon: {
    marginBottom: 32,
  },
  successTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 16,
    textAlign: 'center',
  },
  successDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  emailText: {
    fontFamily: 'Inter-SemiBold',
    fontWeight: '600',
    color: '#8b5cf6',
  },
  backToSignInButton: {
    width: '100%',
    marginBottom: 16,
  },
  resendButton: {
    paddingVertical: 12,
  },
  resendText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
  },
});

export default ForgotPasswordScreen;
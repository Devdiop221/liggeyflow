import React, { useState } from 'react';
import { View, Pressable, SafeAreaView, Dimensions, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Text } from '../../components';

const StyledView = (View);
const StyledPressable = (Pressable);
const StyledSafeAreaView = (SafeAreaView);

const { width, height } = Dimensions.get('window');

const onboardingData = [
  {
    id: 1,
    title: 'Focus on what matters',
    subtitle: 'LiggeyFlow helps you concentrate on your tasks and achieve your goals faster.',
    icon: '🎯'
  },
  {
    id: 2,
    title: 'Track your progress',
    subtitle: 'Monitor your daily achievements and build lasting habits that stick.',
    icon: '📊'
  },
  {
    id: 3,
    title: 'Achieve your goals',
    subtitle: 'Set meaningful objectives and celebrate every milestone on your journey.',
    icon: '🏆'
  }
];

export function OnboardingScreen() {
  const navigation = useNavigation();
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      navigation.navigate('Login' as never);
    }
  };

  const handleSkip = () => {
    navigation.navigate('Login' as never);
  };

  const currentData = onboardingData[currentIndex];

  return (
    <StyledSafeAreaView style={styles.container}>
      {/* Content */}
      <StyledView style={styles.content}>
        {/* Icon Circle */}
        <StyledView style={styles.iconContainer}>
          <LinearGradient
            colors={['#6366f1', '#8b5cf6']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.iconCircle}
          >
            {/* Target Icon */}
            <StyledView style={styles.targetContainer}>
              <StyledView style={styles.targetOuter}>
                <StyledView style={styles.targetMiddle}>
                  <StyledView style={styles.targetInner}>
                    <StyledView style={styles.targetCenter} />
                  </StyledView>
                </StyledView>
              </StyledView>
              {/* Arrow */}
              <StyledView style={styles.arrow}>
                <StyledView style={styles.arrowShaft} />
                <StyledView style={styles.arrowHead} />
                <StyledView style={styles.arrowTail1} />
                <StyledView style={styles.arrowTail2} />
              </StyledView>
            </StyledView>
          </LinearGradient>
        </StyledView>

        {/* Title */}
        <Text style={styles.title}>
          {currentData.title}
        </Text>

        {/* Subtitle */}
        <Text style={styles.subtitle}>
          {currentData.subtitle}
        </Text>
      </StyledView>

      {/* Pagination Dots */}
      <StyledView style={styles.pagination}>
        {onboardingData.map((_, index) => (
          <StyledView
            key={index}
            style={[
              styles.dot,
              index === currentIndex ? styles.activeDot : styles.inactiveDot
            ]}
          />
        ))}
      </StyledView>

      {/* Bottom Actions */}
      <StyledView style={styles.bottomActions}>
        <StyledView style={styles.buttonContainer}>
          <StyledPressable onPress={handleSkip} style={styles.skipButton}>
            <Text style={styles.skipText}>Skip</Text>
          </StyledPressable>

          <StyledPressable onPress={handleNext} style={styles.continueButton}>
            <LinearGradient
              colors={['#8b5cf6', '#a855f7']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.continueGradient}
            >
              <Text style={styles.continueText}>
                {currentIndex === onboardingData.length - 1 ? 'Get Started' : 'Continue'}
              </Text>
            </LinearGradient>
          </StyledPressable>
        </StyledView>
      </StyledView>
    </StyledSafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1b2e', // Dark purple background like in the image
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  iconContainer: {
    marginBottom: 60,
  },
  iconCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  targetContainer: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  targetOuter: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  targetMiddle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  targetInner: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  targetCenter: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ffffff',
  },
  arrow: {
    position: 'absolute',
    top: -10,
    right: -15,
    width: 30,
    height: 30,
  },
  arrowShaft: {
    position: 'absolute',
    top: 12,
    right: 8,
    width: 20,
    height: 2,
    backgroundColor: '#60a5fa',
    transform: [{ rotate: '45deg' }],
  },
  arrowHead: {
    position: 'absolute',
    top: 8,
    right: 5,
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderBottomWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#60a5fa',
    transform: [{ rotate: '45deg' }],
  },
  arrowTail1: {
    position: 'absolute',
    top: 16,
    right: 22,
    width: 6,
    height: 2,
    backgroundColor: '#60a5fa',
    transform: [{ rotate: '20deg' }],
  },
  arrowTail2: {
    position: 'absolute',
    top: 20,
    right: 22,
    width: 6,
    height: 2,
    backgroundColor: '#60a5fa',
    transform: [{ rotate: '-20deg' }],
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 32,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 40,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    fontWeight: '400',
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 16,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 60,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeDot: {
    width: 24,
    backgroundColor: '#8b5cf6',
  },
  inactiveDot: {
    width: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  bottomActions: {
    paddingHorizontal: 32,
    paddingBottom: 50,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skipButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  skipText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  continueButton: {
    flex: 1,
    marginLeft: 32,
  },
  continueGradient: {
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 25,
    alignItems: 'center',
  },
  continueText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
});

export default OnboardingScreen;
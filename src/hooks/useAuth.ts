import { useAuthStore } from '../stores/authStore';

export function useAuth() {
  const {
    user,
    userProfile,
    isLoading,
    isAuthenticated,
    error,
    signIn,
    signUp,
    signOut,
    resetPassword,
    updateProfile,
    clearError
  } = useAuthStore();

  return {
    // State
    user,
    userProfile,
    isLoading,
    isAuthenticated,
    error,

    // Actions
    signIn,
    signUp,
    signOut,
    resetPassword,
    updateProfile,
    clearError,

    // Computed
    displayName: user?.displayName || userProfile?.displayName || 'Utilisateur',
    email: user?.email || '',
    isNewUser: !userProfile?.isOnboardingComplete,
    userId: user?.uid || '',
  };
}

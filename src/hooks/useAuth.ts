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
    email: user?.email || userProfile?.email || '',
    isNewUser: userProfile ? !('isOnboardingComplete' in userProfile ? (userProfile as any).isOnboardingComplete : false) : true,
    userId: user?.id || userProfile?.id || '',
  };
}
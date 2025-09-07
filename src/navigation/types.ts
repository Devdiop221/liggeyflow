export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  SessionSetup: {
    type: 'focus' | 'break';
    duration?: number;
  };
  Settings: undefined;
};

export type AuthStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type TabParamList = {
  Home: undefined;
  Focus: undefined;
  Stats: undefined;
  Profile: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

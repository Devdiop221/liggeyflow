import { ViewProps } from 'react-native';

export type CardVariant = 'default' | 'elevated' | 'outlined' | 'glass';

export interface CardProps extends ViewProps {
  variant?: CardVariant;
  padding?: boolean;
  children: React.ReactNode;
  className?: string;
}

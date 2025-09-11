import { TextProps as RNTextProps } from 'react-native';

export type TextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption' | 'overline';
export type TextWeight = 'light' | 'regular' | 'medium' | 'semibold' | 'bold' | 'black';
export type TextColor =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'muted'
  | 'white'
  | 'black'
  | 'neutral'
  | 'dark'
  | 'light'
  | 'neutral-400'

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  weight?: TextWeight;
  color?: TextColor;
  center?: boolean;
  className?: string;
  children: React.ReactNode;
}

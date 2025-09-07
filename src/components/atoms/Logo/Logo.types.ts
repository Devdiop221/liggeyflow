export type LogoSize = 'sm' | 'md' | 'lg' | 'xl';
export type LogoVariant = 'full' | 'icon' | 'text';

export interface LogoProps {
  size?: LogoSize;
  variant?: LogoVariant;
  className?: string;
}

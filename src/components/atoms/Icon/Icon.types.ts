export type IconName =
  | 'home'
  | 'focus'
  | 'stats'
  | 'profile'
  | 'play'
  | 'pause'
  | 'stop'
  | 'settings'
  | 'check'
  | 'close'
  | 'arrow-left'
  | 'arrow-right'
  | 'plus'
  | 'minus'
  | 'eye'
  | 'eye-off'
  | 'mail'
  | 'lock'
  | 'timer'
  | 'trophy'
  | 'fire'
  | 'target';

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface IconProps {
  name: IconName;
  size?: IconSize;
  color?: string;
  className?: string;
}

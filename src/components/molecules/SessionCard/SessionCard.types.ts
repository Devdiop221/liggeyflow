export interface SessionCardProps {
  title: string;
  duration: number;
  type: 'focus' | 'break';
  completed?: boolean;
  onPress?: () => void;
  className?: string;
}

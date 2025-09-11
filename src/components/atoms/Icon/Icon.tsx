import React from 'react';
import {
  // Navigation & UI
  Home,
  Target,
  BarChart3,
  User,
  Settings,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Plus,
  Minus,
  Check,
  X,

  // Focus & Timer
  Play,
  Pause,
  Square,
  RotateCcw,
  Timer,
  Clock,
  Coffee,
  Zap,

  // Communication
  Mail,
  Lock,
  Eye,
  EyeOff,
  Bell,
  BellOff,

  // Actions
  Edit,
  Trash2,
  Search,
  Filter,
  Download,
  Upload,
  Share,
  Copy,

  // Status
  CheckCircle,
  XCircle,
  AlertCircle,
  Info,
  Award,
  Star,
  Heart,

  // Other
  Sun,
  Moon,
  Globe,
  Camera,
  Image,
  FileText,
  Calendar,
} from 'lucide-react-native';

export type IconName =
  // Navigation & UI
  | 'home'
  | 'focus'
  | 'stats'
  | 'profile'
  | 'settings'
  | 'arrow-left'
  | 'arrow-right'
  | 'chevron-down'
  | 'plus'
  | 'minus'
  | 'check'
  | 'close'

  // Focus & Timer
  | 'play'
  | 'pause'
  | 'stop'
  | 'refresh'
  | 'timer'
  | 'clock'
  | 'coffee'
  | 'zap'

  // Communication
  | 'mail'
  | 'lock'
  | 'eye'
  | 'eye-off'
  | 'bell'
  | 'bell-off'

  // Actions
  | 'edit'
  | 'trash'
  | 'search'
  | 'filter'
  | 'download'
  | 'upload'
  | 'share'
  | 'copy'

  // Status
  | 'check-circle'
  | 'x-circle'
  | 'alert-circle'
  | 'info'
  | 'award'
  | 'star'
  | 'heart'

  // Other
  | 'sun'
  | 'moon'
  | 'globe'
  | 'camera'
  | 'image'
  | 'file-text'
  | 'calendar';

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface IconProps {
  name: IconName;
  size?: IconSize | number;
  color?: string;
  strokeWidth?: number;
  className?: string;
}

// Mapping des noms vers les composants Lucide
const iconMap = {
  // Navigation & UI
  home: Home,
  focus: Target,
  stats: BarChart3,
  profile: User,
  settings: Settings,
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  'chevron-down': ChevronDown,
  plus: Plus,
  minus: Minus,
  check: Check,
  close: X,

  // Focus & Timer
  play: Play,
  pause: Pause,
  stop: Square,
  refresh: RotateCcw,
  timer: Timer,
  clock: Clock,
  coffee: Coffee,
  zap: Zap,

  // Communication
  mail: Mail,
  lock: Lock,
  eye: Eye,
  'eye-off': EyeOff,
  bell: Bell,
  'bell-off': BellOff,

  // Actions
  edit: Edit,
  trash: Trash2,
  search: Search,
  filter: Filter,
  download: Download,
  upload: Upload,
  share: Share,
  copy: Copy,

  // Status
  'check-circle': CheckCircle,
  'x-circle': XCircle,
  'alert-circle': AlertCircle,
  info: Info,
  award: Award,
  star: Star,
  heart: Heart,

  // Other
  sun: Sun,
  moon: Moon,
  globe: Globe,
  camera: Camera,
  image: Image,
  'file-text': FileText,
  calendar: Calendar,
} as const;

const sizeMap: Record<IconSize, number> = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 28,
  xl: 32,
};

export function Icon({
  name,
  size = 'md',
  color = 'currentColor',
  strokeWidth = 2,
  className = '',
  ...props
}: IconProps) {
  const IconComponent = iconMap[name];

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  const iconSize = typeof size === 'number' ? size : sizeMap[size];

  return <IconComponent size={iconSize} color={color} strokeWidth={strokeWidth} {...props} />;
}

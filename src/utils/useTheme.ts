// hooks/useTheme.ts
import { useColorScheme } from 'nativewind';

export function useTheme() {
  const { colorScheme, setColorScheme } = useColorScheme();

  const theme = {
    background: colorScheme === 'dark' ? 'bg-gray-900' : 'bg-white',
    text: colorScheme === 'dark' ? 'text-white' : 'text-gray-900',
    card: colorScheme === 'dark' ? 'bg-gray-800' : 'bg-white',
  };

  return { theme, colorScheme, setColorScheme };
}

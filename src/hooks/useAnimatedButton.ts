// hooks/useAnimatedButton.ts
import { useSharedValue, withSpring } from 'react-native-reanimated';

export function useAnimatedButton() {
  const scale = useSharedValue(1);

  const onPressIn = () => {
    scale.value = withSpring(0.95);
  };

  const onPressOut = () => {
    scale.value = withSpring(1);
  };

  return { scale, onPressIn, onPressOut };
}

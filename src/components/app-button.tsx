import { Pressable, StyleSheet, type PressableProps, type ViewStyle } from 'react-native';

import { ThemedText } from './themed-text';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Variant = 'primary' | 'secondary' | 'danger';

type AppButtonProps = PressableProps & {
  title: string;
  variant?: Variant;
  style?: ViewStyle;
};

// アプリ共通のボタン。onPress で使うのはもちろん、<Link asChild> の子にもできる
export function AppButton({ title, variant = 'primary', style, disabled, ...rest }: AppButtonProps) {
  const theme = useTheme();

  const backgroundColor =
    variant === 'primary' ? theme.primary : variant === 'danger' ? theme.danger : theme.backgroundElement;
  const textColor = variant === 'secondary' ? theme.text : theme.primaryText;

  return (
    <Pressable
      disabled={disabled}
      {...rest}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor, opacity: disabled ? 0.4 : pressed ? 0.85 : 1 },
        style,
      ]}>
      <ThemedText style={[styles.label, { color: textColor }]}>{title}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.four,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
});

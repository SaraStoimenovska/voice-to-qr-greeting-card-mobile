import { Pressable, StyleSheet, Text } from 'react-native';

type Props = { label: string; accent: string; onPress: () => void; disabled?: boolean; variant?: 'solid' | 'outline' | 'round'; size?: number };

export function Button({ label, accent, onPress, disabled, variant = 'solid', size = 120 }: Props) {
  const outline = variant === 'outline';
  return (
    <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled}
      style={[s.base, outline ? { borderWidth: 2, borderColor: accent } : { backgroundColor: accent },
        variant === 'round' && { width: size, height: size, borderRadius: size / 2, alignSelf: 'center' }, disabled && s.disabled]}>
      <Text style={[s.text, outline && { color: accent }]}>{label}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  base: { minHeight: 48, paddingHorizontal: 16, borderRadius: 99, alignItems: 'center', justifyContent: 'center' },
  text: { color: '#fff', fontWeight: '600', fontSize: 16, textAlign: 'center' },
  disabled: { opacity: 0.5 },
});

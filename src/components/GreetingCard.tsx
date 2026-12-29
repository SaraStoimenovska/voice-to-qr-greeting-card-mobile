import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useText } from '../i18n';
import type { TemplateName, Theme } from '../theme/templates';

type Props = { theme: Theme; template?: TemplateName; to: string; from: string; message: string; children?: ReactNode };

export function GreetingCard({ theme, template, to, from, message, children }: Props) {
  const { t } = useText();
  const [width, style, color] = theme.border.split(' ');
  const line = [s.line, { color: theme.ink }];
  return (
    <View style={[s.card, { backgroundColor: theme.card, borderColor: color, borderWidth: parseInt(width, 10), borderStyle: style === 'double' ? 'solid' : (style as 'solid' | 'dashed' | 'dotted') }]}>
      {theme.emoji && <Text style={s.emoji}>{theme.emoji}</Text>}
      {template && <Text style={[line, s.headline]}>{t.templates[template].headline}</Text>}
      {!!to && <Text style={line}>{t.dear(to)}</Text>}
      {!!message && <Text style={line}>{message}</Text>}
      {children}
      {!!from && <Text style={line}>{t.from(from)}</Text>}
    </View>
  );
}

const s = StyleSheet.create({
  card: { borderRadius: 12, padding: 24, gap: 12, elevation: 6 },
  emoji: { fontSize: 64, textAlign: 'center' },
  headline: { fontSize: 24, fontWeight: '700' },
  line: { fontSize: 16, textAlign: 'center' },
});

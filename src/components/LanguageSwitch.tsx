import { Pressable, Text, View } from 'react-native';
import { useText, type Language } from '../i18n';

export function LanguageSwitch({ color, accent }: { color: string; accent: string }) {
  const { language, setLanguage } = useText();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 6 }}>
      {(['mk', 'en'] as Language[]).map(code => (
        <Pressable key={code} onPress={() => setLanguage(code)}
          style={{ paddingVertical: 6, paddingHorizontal: 14, borderRadius: 99, borderWidth: 2, borderColor: language === code ? accent : color, backgroundColor: language === code ? accent : 'transparent' }}>
          <Text style={{ color: language === code ? '#fff' : color, fontWeight: '600' }}>{code.toUpperCase()}</Text>
        </Pressable>
      ))}
    </View>
  );
}

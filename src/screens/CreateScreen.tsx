import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { AudioPlayer } from '../components/AudioPlayer';
import { Button } from '../components/Button';
import { GreetingCard } from '../components/GreetingCard';
import { LanguageSwitch } from '../components/LanguageSwitch';
import { QrCard } from '../components/QrCard';
import { TemplatePicker } from '../components/TemplatePicker';
import { Turnstile } from '../components/Turnstile';
import { MAX_SECONDS } from '../config';
import { useCreateMessage } from '../hooks/useCreateMessage';
import { useRecorder } from '../hooks/useRecorder';
import { useText } from '../i18n';
import { DEFAULT_THEME, TEMPLATES, type TemplateName, type Theme } from '../theme/templates';

const EMPTY = { to: '', from: '', message: '' };

export function CreateScreen() {
  const { t, language } = useText();
  const [form, setForm] = useState(EMPTY);
  const [template, setTemplate] = useState<TemplateName>();
  const recorder = useRecorder();
  const save = useCreateMessage();
  const theme: Theme = template ? TEMPLATES[template] : DEFAULT_THEME;
  const { uri, isRecording } = recorder;
  const hasContent = Boolean(form.to.trim() || form.from.trim() || form.message.trim() || template || uri);

  const input = (key: keyof typeof EMPTY, placeholder: string, max: number) => (
    <TextInput value={form[key]} onChangeText={value => setForm(f => ({ ...f, [key]: value }))} placeholder={placeholder}
      placeholderTextColor="#667" maxLength={max} multiline={key === 'message'} style={[s.input, key === 'message' && s.message]} />
  );

  function record() {
    save.clear();
    recorder.start();
  }

  function reset() {
    setForm(EMPTY);
    setTemplate(undefined);
    recorder.reset();
    save.clear();
  }

  return (
    <ScrollView style={{ backgroundColor: theme.page }} contentContainerStyle={s.page} keyboardShouldPersistTaps="handled">
      {!save.link && <LanguageSwitch color={theme.onPage} accent={theme.accent} />}
      <Text style={[s.title, { color: theme.onPage }]}>{t.title}</Text>
      <Button variant="round" accent={theme.accent} disabled={save.saving}
        label={isRecording ? t.stop : uri ? t.record_again : t.record} onPress={isRecording ? recorder.stop : record} />
      {isRecording && <Text style={[s.center, { color: theme.onPage }]}>{recorder.seconds}s / {MAX_SECONDS}s</Text>}
      {recorder.denied && <Text style={[s.center, { color: theme.onPage }]}>{t.allow_microphone}</Text>}

      {!save.link && (
        <>
          {input('to', t.to_placeholder, 40)}
          {input('from', t.from_placeholder, 40)}
          {input('message', t.message_placeholder, 200)}
          <TemplatePicker value={template} onChange={setTemplate} />
          {hasContent && (
            <>
              <Text style={[s.label, { color: theme.onPage }]}>{t.preview}</Text>
              <GreetingCard theme={theme} template={template} {...form}>
                {!!uri && <AudioPlayer uri={uri} levels={recorder.levels} ink={theme.ink} accent={theme.accent} />}
              </GreetingCard>
            </>
          )}
          {!!uri && !save.saving && <Turnstile key={save.attempt} onToken={save.setToken} />}
          {!!uri && (
            <Button accent={theme.accent} label={save.saving ? t.saving : t.create_qr} disabled={save.saving || !save.token}
              onPress={() => save.create(uri, { ...form, template: template ?? '', language })} />
          )}
        </>
      )}

      {!!save.link && <QrCard link={save.link} audioUri={uri} accent={theme.accent} color={theme.onPage} />}
      {save.failed && <Text accessibilityRole="alert" style={[s.center, { color: theme.onPage }]}>{t.save_failed}</Text>}
      <Button variant="outline" accent={theme.onPage} label={t.reset} onPress={reset} disabled={save.saving || isRecording} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { padding: 16, paddingTop: 48, paddingBottom: 48, gap: 12 },
  title: { fontSize: 28, fontWeight: '700', textAlign: 'center' },
  center: { textAlign: 'center' },
  label: { textAlign: 'center', fontSize: 14, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1 },
  input: { backgroundColor: '#fff', color: '#1c2540', borderRadius: 8, borderWidth: 1, borderColor: '#9aa6c0', padding: 12, fontSize: 16 },
  message: { minHeight: 90, textAlignVertical: 'top' },
});

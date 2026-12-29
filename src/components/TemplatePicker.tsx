import { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { useText } from '../i18n';
import { TEMPLATES, type TemplateName } from '../theme/templates';

export function TemplatePicker({ value, onChange }: { value?: TemplateName; onChange: (name?: TemplateName) => void }) {
  const { t } = useText();
  const [open, setOpen] = useState(false);
  const label = (name?: TemplateName) => (name ? t.templates[name].label : t.no_template);
  const row = { padding: 14 };
  return (
    <>
      <Pressable accessibilityLabel={t.template} onPress={() => setOpen(true)} style={[row, { backgroundColor: '#fff', borderRadius: 8 }]}>
        <Text style={{ fontSize: 16 }}>{label(value)}  ▾</Text>
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={{ flex: 1, justifyContent: 'center', padding: 32, backgroundColor: '#0008' }} onPress={() => setOpen(false)}>
          <View style={{ backgroundColor: '#fff', borderRadius: 12 }}>
            {[undefined, ...(Object.keys(TEMPLATES) as TemplateName[])].map(name => (
              <Pressable key={name ?? 'none'} style={row} onPress={() => { onChange(name); setOpen(false); }}>
                <Text style={{ fontSize: 16, fontWeight: name === value ? '700' : '400' }}>{label(name)}</Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

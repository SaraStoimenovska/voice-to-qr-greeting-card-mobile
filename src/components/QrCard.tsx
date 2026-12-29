import { useRef, useState, type ComponentRef } from 'react';
import { Text, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Asset, requestPermissionsAsync } from 'expo-media-library';
import * as Sharing from 'expo-sharing';
import QRCode from 'react-native-qrcode-svg';
import { captureRef } from 'react-native-view-shot';
import { useText } from '../i18n';
import { Button } from './Button';

export function QrCard({ link, audioUri, accent, color }: { link: string; audioUri: string; accent: string; color: string }) {
  const { t } = useText();
  const card = useRef<ComponentRef<typeof View>>(null);
  const share = async () => Sharing.shareAsync(await captureRef(card, { format: 'png' }));
  const [status, setStatus] = useState<'saved' | 'save_image_failed' | ''>('');

  async function download() {
    try {
      // true = write only, the app never reads the gallery
      const { granted } = await requestPermissionsAsync(true, []);
      if (!granted) return setStatus('save_image_failed');
      await Asset.create(await captureRef(card, { format: 'png' }));
      setStatus('saved');
    } catch (error) {
      console.error(error);
      setStatus('save_image_failed');
    }
  }

  return (
    <View style={{ gap: 12 }}>
      <View ref={card} collapsable={false} style={{ alignSelf: 'center', alignItems: 'center', gap: 16, padding: 24, borderRadius: 16, backgroundColor: '#fff' }}>
        <QRCode value={link} size={240} />
        <Text style={{ color: '#1c2540', fontWeight: '600', textAlign: 'center', maxWidth: 240 }}>{t.scan_caption}</Text>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
        <Button accent={accent} label={t.share} onPress={share} />
        <Button accent={accent} label={t.download} onPress={download} />
        <Button accent={accent} label={t.copy_link} onPress={() => { Clipboard.setStringAsync(link); }} />
        <Button accent={accent} label={`${t.share} MP4`} onPress={() => Sharing.shareAsync(audioUri, { mimeType: 'audio/mp4' })} />
      </View>
      {status && <Text style={{ textAlign: 'center', color }}>{t[status]}</Text>}
    </View>
  );
}

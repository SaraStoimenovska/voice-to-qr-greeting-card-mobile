import { View } from 'react-native';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { Button } from './Button';

const BARS = 40;

export function AudioPlayer({ uri, levels, ink, accent }: { uri: string; levels: number[]; ink: string; accent: string }) {
  const player = useAudioPlayer(uri);
  const { playing, currentTime, duration } = useAudioPlayerStatus(player);
  const progress = duration ? currentTime / duration : 0;
  const peak = Math.max(...levels, 0.01);

  async function toggle() {
    if (playing) return player.pause();
    if (currentTime >= duration) await player.seekTo(0);
    player.play();
  }

  return (
    <View style={{ gap: 12 }}>
      <View accessibilityElementsHidden style={{ flexDirection: 'row', alignItems: 'center', gap: 2, height: 64 }}>
        {Array.from({ length: BARS }, (_, i) => {
          const level = (levels[Math.floor((i / BARS) * levels.length)] ?? 0) / peak;
          return <View key={i} style={{ flex: 1, borderRadius: 3, height: Math.max(5, level * 64), backgroundColor: i / BARS < progress ? accent : ink }} />;
        })}
      </View>
      <Button variant="round" size={80} accent={accent} label={playing ? '❚❚' : '▶'} onPress={toggle} />
    </View>
  );
}

import { useEffect, useRef, useState } from 'react';
import { AudioModule, RecordingPresets, setAudioModeAsync, useAudioRecorder, useAudioRecorderState } from 'expo-audio';
import { MAX_SECONDS } from '../config';

export function useRecorder() {
  const recorder = useAudioRecorder({ ...RecordingPresets.HIGH_QUALITY, isMeteringEnabled: true });
  const { durationMillis, metering } = useAudioRecorderState(recorder, 100);
  const [isRecording, setIsRecording] = useState(false);
  const [uri, setUri] = useState('');
  const [levels, setLevels] = useState<number[]>([]);
  const [denied, setDenied] = useState(false);
  const busy = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // metering is in decibels, -60 and below counts as silence
  useEffect(() => {
    if (isRecording && metering !== undefined) setLevels(list => [...list, Math.max(0, 1 + metering / 60)]);
  }, [isRecording, metering, durationMillis]);

  async function stop() {
    clearTimeout(timer.current);
    await recorder.stop();
    await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
    setUri(recorder.uri ?? '');
    setIsRecording(false);
  }

  async function start() {
    if (busy.current || isRecording) return;
    busy.current = true;
    try {
      const { granted } = await AudioModule.requestRecordingPermissionsAsync();
      setDenied(!granted);
      if (!granted) return;
      setUri('');
      setLevels([]);
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      recorder.record();
      setIsRecording(true);
      timer.current = setTimeout(stop, MAX_SECONDS * 1000);
    } finally {
      busy.current = false;
    }
  }

  function reset() {
    setUri('');
    setLevels([]);
  }

  return { isRecording, uri, levels, denied, seconds: Math.floor(durationMillis / 1000), start, stop, reset };
}

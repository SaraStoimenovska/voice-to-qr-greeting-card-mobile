import { fetch } from 'expo/fetch';
import { File } from 'expo-file-system';
import { SUPABASE_KEY, SUPABASE_URL } from '../config';

export async function saveMessage(uri: string, fields: Record<string, string>): Promise<string> {
  const file = new File(uri);
  const form = new FormData();
  // expo/fetch reads any part that has bytes(), and this sets the type the function accepts
  form.append('audio', { name: 'recording.m4a', type: 'audio/mp4', bytes: () => file.bytes() } as unknown as Blob);
  Object.entries(fields).forEach(([key, value]) => form.append(key, value));

  const response = await fetch(`${SUPABASE_URL}/functions/v1/create-message`, {
    method: 'POST', headers: { apikey: SUPABASE_KEY }, body: form,
  });
  if (!response.ok) throw new Error(`Save failed: ${response.status} ${await response.text()}`);
  return ((await response.json()) as { id: string }).id;
}

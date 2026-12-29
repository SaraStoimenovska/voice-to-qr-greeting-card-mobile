import { useState } from 'react';
import { saveMessage } from '../api/messages';
import { WEB_URL } from '../config';

export function useCreateMessage() {
  const [token, setToken] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const [link, setLink] = useState('');

  async function create(uri: string, fields: Record<string, string>) {
    setSaving(true);
    setFailed(false);
    try {
      setLink(`${WEB_URL}?id=${await saveMessage(uri, { ...fields, token })}`);
    } catch (error) {
      console.error(error);
      setFailed(true);
    } finally {
      // a Turnstile token works once
      setSaving(false);
      setToken('');
      setAttempt(n => n + 1);
    }
  }

  function clear() {
    setLink('');
    setFailed(false);
  }

  return { token, setToken, attempt, saving, failed, link, create, clear };
}

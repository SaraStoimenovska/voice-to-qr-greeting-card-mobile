# Voice Message QR (mobile)

Record a short message, pick a greeting card and share it as a QR code. Whoever scans it sees the card and hears your voice in the browser, with no app to install.

The message page and backend live in the web app: https://github.com/sarastoimenovska/voice-to-qr-greeting-card

## Features

- Recordings up to 30 seconds
- Optional To, From and message fields
- Greeting card templates, Macedonian and English
- Card preview with waveform player
- QR code: share, download or copy the link

## Stack

React Native, Expo, TypeScript, Supabase, Cloudflare Turnstile

## Run

```bash
npm install
npx expo start
```

Public settings are in `src/config.ts`: Supabase URL and publishable key, Turnstile site key and the web app address. Never put a secret key there.

## Build

```bash
npx eas-cli@latest build -p android --profile preview     # APK
npx eas-cli@latest build -p android --profile production  # AAB for Google Play
```

## Structure

```
src/screens      screens
src/components   UI parts
src/hooks        recording and saving logic
src/api          Supabase calls
src/i18n         translations
src/theme        card templates
```

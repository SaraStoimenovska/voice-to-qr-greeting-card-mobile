import { WebView } from 'react-native-webview';
import { TURNSTILE_SITE_KEY, WEB_URL } from '../config';

const html = `<meta name="viewport" content="width=device-width,initial-scale=1">
<body style="margin:0;background:transparent"><div id="box"></div>
<script src="https://challenges.cloudflare.com/turnstile/v0/api.js?onload=ready&render=explicit" async></script>
<script>
const send = t => window.ReactNativeWebView.postMessage(t);
function ready() { turnstile.render('#box', { sitekey: '${TURNSTILE_SITE_KEY}', size: 'flexible',
  callback: send, 'expired-callback': () => send(''), 'error-callback': () => send('') }); }
</script></body>`;

// baseUrl makes Turnstile see your website's hostname
export function Turnstile({ onToken }: { onToken: (token: string) => void }) {
  return (
    <WebView
      originWhitelist={['*']}
      source={{ html, baseUrl: WEB_URL }}
      onMessage={e => onToken(e.nativeEvent.data)}
      style={{ height: 75, backgroundColor: 'transparent' }}
    />
  );
}

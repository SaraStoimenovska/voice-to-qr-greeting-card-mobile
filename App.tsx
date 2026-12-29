import { LanguageProvider } from './src/i18n';
import { CreateScreen } from './src/screens/CreateScreen';

export default function App() {
  return (
    <LanguageProvider>
      <CreateScreen />
    </LanguageProvider>
  );
}

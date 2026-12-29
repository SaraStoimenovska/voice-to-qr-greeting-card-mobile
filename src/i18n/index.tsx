import { createContext, useContext, useState, type ReactNode } from 'react';
import { en } from './en';
import { mk } from './mk';

export type Language = 'en' | 'mk';
const Context = createContext({ language: 'mk' as Language, setLanguage: (_: Language) => {}, t: mk });
export const useText = () => useContext(Context);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('mk');
  return <Context.Provider value={{ language, setLanguage, t: language === 'mk' ? mk : en }}>{children}</Context.Provider>;
}

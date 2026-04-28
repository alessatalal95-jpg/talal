'use client';
import { createContext, useContext, useState, ReactNode } from 'react';
import { Lang } from '@/lib/i18n';

interface AppContextType {
  lang:              Lang;
  setLang:           (l: Lang) => void;
  sidebarOpen:       boolean;
  setSidebarOpen:    (v: boolean) => void;
  selectedCountry:   string | null;
  setSelectedCountry:(c: string | null) => void;
}

const AppContext = createContext<AppContextType>({} as AppContextType);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState]               = useState<Lang>('en');
  const [sidebarOpen, setSidebarOpen]      = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  const setLang = (l: Lang) => {
    setLangState(l);
    document.documentElement.dir  = l === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = l;
  };

  return (
    <AppContext.Provider value={{ lang, setLang, sidebarOpen, setSidebarOpen, selectedCountry, setSelectedCountry }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);

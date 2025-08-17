'use client';

import '@ant-design/v5-patch-for-react-19';
import { Provider } from 'react-redux';
import { useEffect, useRef, type PropsWithChildren } from 'react';
import { makeStore, type AppStore, type RootState } from '@/store';
import { saveCities, loadCities, saveTheme, loadTheme } from '@/lib/storage';
import { setCities } from '@/store/citiesSlice';
import { setTheme } from '@/store/themeSlice';
import { ConfigProvider, App as AntApp, theme as antdTheme } from 'antd';

export default function Providers({ children }: PropsWithChildren) {
  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  const currentTheme = storeRef.current?.getState().theme.current || 'light';

  const theme = {
    token: {
      colorPrimary: "#0891b2",
      colorSuccess: "#10b981",
      colorWarning: "#f59e0b",
      colorError: "#ef4444",
      borderRadius: 12,
      fontFamily: "var(--font-open-sans)",
    },
    components: {
      Card: {
        borderRadius: 16,
        colorBgContainer: currentTheme === 'dark' ? '#1e293b' : '#ffffff',
      },
      Button: {
        borderRadius: 8,
      },
      Input: {
        borderRadius: 8,
      },
      Statistic: {
        colorText: currentTheme === 'dark' ? '#f1f5f9' : '#1e293b',
        colorTextDescription: currentTheme === 'dark' ? '#94a3b8' : '#64748b',
      },
    },
  }

  useEffect(() => {
    const store = storeRef.current!;

    const persistedCities = loadCities();
    const persistedTheme = loadTheme();
    store.dispatch(setCities(persistedCities));
    store.dispatch(setTheme(persistedTheme));

    document.documentElement.setAttribute('data-theme', persistedTheme);

    const unsubscribe = store.subscribe(() => {
      const state: RootState = store.getState();
      saveCities(state.cities.items);
      saveTheme(state.theme.current);
      
      document.documentElement.setAttribute('data-theme', state.theme.current);
    });
    return unsubscribe;
  }, []);

  return (
    <Provider store={storeRef.current!}>
      <ConfigProvider
        theme={{
          ...theme,
          algorithm: currentTheme === 'dark' 
            ? antdTheme.darkAlgorithm 
            : antdTheme.defaultAlgorithm,
        }}
      >
        <AntApp>
          {children}
        </AntApp>
      </ConfigProvider>
    </Provider>
  );
}
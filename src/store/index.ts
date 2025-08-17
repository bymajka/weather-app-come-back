import { configureStore } from '@reduxjs/toolkit';
import cities from './citiesSlice';
import theme from './themeSlice';
import { openWeatherApi } from './openApiWeather';

export const makeStore = () =>
  configureStore({
    reducer: {
      cities,
      theme,
      [openWeatherApi.reducerPath]: openWeatherApi.reducer,
    },
    middleware: (getDefaultMiddleware) => 
      getDefaultMiddleware().concat(openWeatherApi.middleware),
    devTools: process.env.NODE_ENV !== 'production',
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
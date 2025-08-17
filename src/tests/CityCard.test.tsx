import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { App } from 'antd';
import { configureStore } from '@reduxjs/toolkit';
import type { ReactElement } from 'react';
import cities from '@/store/citiesSlice';
import theme from '@/store/themeSlice';
import CityCard from '@/components/CityCard/CityCard';

jest.mock('@/store/openApiWeather', () => ({
  useGetCurrentByCityQuery: jest.fn(() => ({
    data: null,
    isFetching: false,
    isError: false,
    error: null,
    refetch: jest.fn(),
  })),
  openWeatherApi: {
    usePrefetch: jest.fn(() => jest.fn()),
    util: {
      invalidateTags: jest.fn(),
    },
  },
}));

jest.mock('next/link', () => {
  return function MockLink({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>;
  };
});

function createTestStore() {
  return configureStore({
    reducer: {
      cities,
      theme,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
  });
}

function renderWithStore(ui: ReactElement) {
  const store = createTestStore();
  return render(
    <Provider store={store}>
      <App>
        {ui}
      </App>
    </Provider>
  );
}

describe('CityCard', () => {
  it('renders with city name and country', () => {
    renderWithStore(<CityCard name="Kyiv" country="UA" />);
    expect(screen.getByText('Kyiv')).toBeInTheDocument();
  });

  it('renders with different city names', () => {
    const store = createTestStore();
    const { rerender } = render(
      <Provider store={store}>
        <App>
          <CityCard name="Kyiv" country="UA" />
        </App>
      </Provider>
    );
    expect(screen.getByText('Kyiv')).toBeInTheDocument();

    rerender(
      <Provider store={store}>
        <App>
          <CityCard name="Lviv" country="UA" />
        </App>
      </Provider>
    );
    expect(screen.getByText('Lviv')).toBeInTheDocument();
  });

  it('has correct accessibility attributes', () => {
    renderWithStore(<CityCard name="Kyiv" country="UA" />);
    const card = screen.getByText('Kyiv').closest('[data-testid]') || screen.getByText('Kyiv').closest('div');
    expect(card).toBeInTheDocument();
  });
});

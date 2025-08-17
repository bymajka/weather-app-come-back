import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { App } from 'antd';
import type { ReactElement } from 'react';
import { makeStore } from '@/store';
import CityList from '@/components/CityList/CityList';

jest.mock('@/components/CityCard/CityCard', () => {
  return function MockCityCard({ name }: { name: string }) {
    return <div data-testid={`city-card-${name}`}>{name}</div>;
  };
});

function renderWithStore(ui: ReactElement) {
  const store = makeStore();
  return render(
    <Provider store={store}>
      <App>
        {ui}
      </App>
    </Provider>
  );
}

describe('CityList', () => {
  it('shows empty state when no cities are added', async () => {
    renderWithStore(<CityList />);
    
    await waitFor(() => {
      expect(screen.getByText('Поки що немає міст')).toBeInTheDocument();
    });
    
    expect(screen.getByText('Додайте перше місто, щоб почати відстежувати погоду')).toBeInTheDocument();
  });

  it('renders city cards when cities are present', async () => {
    const store = makeStore();
    store.dispatch({ type: 'cities/addCity', payload: 'Kyiv' });
    store.dispatch({ type: 'cities/addCity', payload: 'Lviv' });
    
    render(
      <Provider store={store}>
        <App>
          <CityList />
        </App>
      </Provider>
    );
    
    await waitFor(() => {
      expect(screen.getByTestId('city-card-Kyiv')).toBeInTheDocument();
      expect(screen.getByTestId('city-card-Lviv')).toBeInTheDocument();
    });
  });
});

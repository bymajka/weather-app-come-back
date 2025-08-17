import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { App } from 'antd';
import { makeStore } from '@/store';
import AddCityForm from '@/components/AddCityForm/AddCityForm';
import CityList from '@/components/CityList/CityList';
import ThemeToggle from '@/components/ThemeToggle/ThemeToggle';

jest.mock('@/components/CityCard/CityCard', () => {
  return function MockCityCard({ name }: { name: string }) {
    return <div data-testid={`city-card-${name}`}>{name}</div>;
  };
});

function renderApp() {
  const store = makeStore();
  return render(
    <Provider store={store}>
      <App>
        <div>
          <ThemeToggle />
          <AddCityForm />
          <CityList />
        </div>
      </App>
    </Provider>
  );
}

describe('App Integration', () => {
  it('allows adding a city and displays it in the list', async () => {
    renderApp();
    
    // Initially empty state
    await waitFor(() => {
      expect(screen.getByText('Поки що немає міст')).toBeInTheDocument();
    });
    
    // Add a city
    const input = screen.getByPlaceholderText(/Додати місто/i);
    const form = input.closest('form')!;
    
    fireEvent.change(input, { target: { value: 'Kyiv' } });
    fireEvent.submit(form);
    
    // Check that city appears in the list
    await waitFor(() => {
      expect(screen.getByTestId('city-card-Kyiv')).toBeInTheDocument();
    });
    
    // Check that input is cleared
    expect((input as HTMLInputElement).value).toBe('');
  });

  it('allows adding multiple cities', async () => {
    const store = makeStore();
    
    render(
      <Provider store={store}>
        <App>
          <div>
            <ThemeToggle />
            <AddCityForm />
            <CityList />
          </div>
        </App>
      </Provider>
    );
    
    // Initially empty state
    await waitFor(() => {
      expect(screen.getByText('Поки що немає міст')).toBeInTheDocument();
    });
    
    const input = screen.getByPlaceholderText(/Додати місто/i);
    const form = input.closest('form')!;
    
    // Add first city
    fireEvent.change(input, { target: { value: 'Kyiv' } });
    fireEvent.submit(form);
    
    // Wait for first city to be added
    await waitFor(() => {
      expect(screen.getByTestId('city-card-Kyiv')).toBeInTheDocument();
    });
    
    // Add second city
    fireEvent.change(input, { target: { value: 'Lviv' } });
    fireEvent.submit(form);
    
    // Wait for second city to be added
    await waitFor(() => {
      expect(screen.getByTestId('city-card-Lviv')).toBeInTheDocument();
    });
  });

  it('theme toggle works correctly', () => {
    renderApp();
    
    const themeButton = screen.getByTitle('Перемкнути на темну тему');
    
    // Initially light theme
    expect(themeButton).toHaveAttribute('title', 'Перемкнути на темну тему');
    
    // Toggle to dark theme
    fireEvent.click(themeButton);
    expect(themeButton).toHaveAttribute('title', 'Перемкнути на світлу тему');
    
    // Toggle back to light theme
    fireEvent.click(themeButton);
    expect(themeButton).toHaveAttribute('title', 'Перемкнути на темну тему');
  });

  it('prevents adding empty cities', async () => {
    renderApp();
    
    const input = screen.getByPlaceholderText(/Додати місто/i);
    const form = input.closest('form')!;
    
    // Try to submit empty form
    fireEvent.submit(form);
    
    // Should still show empty state
    await waitFor(() => {
      expect(screen.getByText('Поки що немає міст')).toBeInTheDocument();
    });
  });

  it('handles form input correctly', () => {
    renderApp();
    
    const input = screen.getByPlaceholderText(/Додати місто/i);
    
    // Type in the input
    fireEvent.change(input, { target: { value: 'Test City' } });
    expect((input as HTMLInputElement).value).toBe('Test City');
    
    // Clear the input
    fireEvent.change(input, { target: { value: '' } });
    expect((input as HTMLInputElement).value).toBe('');
  });
});

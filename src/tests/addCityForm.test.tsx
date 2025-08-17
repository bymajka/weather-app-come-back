import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { App } from 'antd';
import type { ReactElement } from 'react';
import { makeStore } from '@/store';
import AddCityForm from '@/components/AddCityForm/AddCityForm';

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

describe('AddCityForm', () => {
  it('renders form with input field', () => {
    renderWithStore(<AddCityForm />);
    const input = screen.getByPlaceholderText(/Додати місто/i);
    expect(input).toBeInTheDocument();
  });

  it('adds a city via the form', async () => {
    const store = makeStore();
    
    render(
      <Provider store={store}>
        <App>
          <AddCityForm />
        </App>
      </Provider>
    );
    
    const input = screen.getByPlaceholderText(/Додати місто/i);
    const form = input.closest('form')!;
    
    fireEvent.change(input, { target: { value: 'Kyiv' } });
    fireEvent.submit(form);
    
    await waitFor(() => {
      expect((input as HTMLInputElement).value).toBe('');
    });
    
    const state = store.getState();
    expect(state.cities.items).toHaveLength(1);
    expect(state.cities.items[0].name).toBe('Kyiv');
  });

  it('prevents adding empty city', () => {
    const store = makeStore();
    const initialState = store.getState();
    
    render(
      <Provider store={store}>
        <App>
          <AddCityForm />
        </App>
      </Provider>
    );
    
    const input = screen.getByPlaceholderText(/Додати місто/i);
    const form = input.closest('form')!;
    
    fireEvent.submit(form);
    
    const state = store.getState();
    expect(state.cities.items).toHaveLength(initialState.cities.items.length);
  });
});
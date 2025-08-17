import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { App } from 'antd';
import type { ReactElement } from 'react';
import { makeStore } from '@/store';
import ThemeToggle from '@/components/ThemeToggle/ThemeToggle';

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

describe('ThemeToggle', () => {
  it('renders with light theme by default', () => {
    renderWithStore(<ThemeToggle />);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('title', 'Перемкнути на темну тему');
  });

  it('toggles theme when clicked', () => {
    renderWithStore(<ThemeToggle />);
    const button = screen.getByRole('button');
    
    // Initially light theme
    expect(button).toHaveAttribute('title', 'Перемкнути на темну тему');
    
    // Click to toggle to dark theme
    fireEvent.click(button);
    expect(button).toHaveAttribute('title', 'Перемкнути на світлу тему');
    
    // Click again to toggle back to light theme
    fireEvent.click(button);
    expect(button).toHaveAttribute('title', 'Перемкнути на темну тему');
  });

  it('has correct styling classes', () => {
    renderWithStore(<ThemeToggle />);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('themeToggle');
  });
});

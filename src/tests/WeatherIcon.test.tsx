import React from 'react';
import { render, screen } from '@testing-library/react';
import WeatherIcon from '@/components/WeatherIcon';

describe('WeatherIcon', () => {
  it('renders with default props', () => {
    render(<WeatherIcon code="01d" />);
    const container = screen.getByTestId('weather-icon');
    expect(container).toBeInTheDocument();
    expect(container).toHaveClass('weatherIcon', 'sun');
  });

  it('renders with custom alt text', () => {
    render(<WeatherIcon code="03d" alt="Cloudy weather" />);
    const container = screen.getByTitle('Cloudy weather');
    expect(container).toBeInTheDocument();
  });

  it('renders with custom className', () => {
    render(<WeatherIcon code="04d" className="custom-icon" />);
    const svg = screen.getByTestId('weather-icon').querySelector('svg');
    expect(svg).toHaveClass('custom-icon');
  });

  it('renders different weather icons based on code', () => {
    const { rerender } = render(<WeatherIcon code="01d" />);
    expect(screen.getByTestId('weather-icon')).toHaveClass('sun');

    rerender(<WeatherIcon code="10d" />);
    expect(screen.getByTestId('weather-icon')).toHaveClass('rain');

    rerender(<WeatherIcon code="13d" />);
    expect(screen.getByTestId('weather-icon')).toHaveClass('snow');
  });

  it('renders default wind icon when no code provided', () => {
    render(<WeatherIcon />);
    const container = screen.getByTestId('weather-icon');
    expect(container).toHaveClass('weatherIcon', 'default');
  });

  it('applies correct styling classes for different weather types', () => {
    const { rerender } = render(<WeatherIcon code="01d" />);
    expect(screen.getByTestId('weather-icon')).toHaveClass('sun');

    rerender(<WeatherIcon code="02d" />);
    expect(screen.getByTestId('weather-icon')).toHaveClass('cloud');

    rerender(<WeatherIcon code="11d" />);
    expect(screen.getByTestId('weather-icon')).toHaveClass('thunder');

    rerender(<WeatherIcon code="50d" />);
    expect(screen.getByTestId('weather-icon')).toHaveClass('fog');
  });
});

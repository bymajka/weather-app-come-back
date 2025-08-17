import React from 'react';
import { render, screen } from '@testing-library/react';
import TemperatureChart from '@/components/TemperatureChart/TemperatureChart';
import type { OneCallHourly, Forecast3H } from '@/store/openApiWeather';

jest.mock('recharts', () => ({
  LineChart: ({ children, data }: { children: React.ReactNode; data?: unknown[] }) => <div data-testid="line-chart" data-points={data?.length}>{children}</div>,
  Line: () => <div data-testid="line" />,
  XAxis: () => <div data-testid="x-axis" />,
  YAxis: () => <div data-testid="y-axis" />,
  Tooltip: () => <div data-testid="tooltip" />,
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => <div data-testid="responsive-container">{children}</div>,
}));

describe('TemperatureChart', () => {
  it('renders empty state when no data provided', () => {
    render(<TemperatureChart />);
    expect(screen.getByText('Немає даних на сьогодні')).toBeInTheDocument();
  });

  it('renders chart with hourly data', () => {
    const mockHourly: OneCallHourly = {
      hourly: [
        {
          dt: Math.floor(Date.now() / 1000) + 3600, // 1 hour from now
          temp: 20,
          pressure: 1013,
          humidity: 60,
          wind_speed: 5,
          wind_deg: 180,
          wind_gust: 8,
          clouds: 20,
          pop: 0.1,
          weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
        },
        {
          dt: Math.floor(Date.now() / 1000) + 7200, // 2 hours from now
          temp: 22,
          pressure: 1012,
          humidity: 55,
          wind_speed: 6,
          wind_deg: 185,
          wind_gust: 9,
          clouds: 25,
          pop: 0.2,
          weather: [{ id: 801, main: 'Clouds', description: 'few clouds', icon: '02d' }],
        },
      ],
      timezone_offset: 0,
    };

    render(<TemperatureChart hourly={mockHourly} />);
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
    expect(screen.getByTestId('responsive-container')).toBeInTheDocument();
  });

  it('renders chart with forecast data', () => {
    const mockForecast: Forecast3H = {
      list: [
        {
          dt: Math.floor(Date.now() / 1000),
          main: { temp: 20 },
          weather: [{ id: 800, description: 'clear sky', icon: '01d' }],
        },
        {
          dt: Math.floor(Date.now() / 1000) + 10800, // 3 hours from now
          main: { temp: 22 },
          weather: [{ id: 801, description: 'few clouds', icon: '02d' }],
        },
      ],
      city: { name: 'Test City', country: 'Test Country', coord: { lat: 50, lon: 30 } },
    };

    render(<TemperatureChart forecast={mockForecast} />);
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
  });

  it('prioritizes hourly data over forecast data', () => {
    const mockHourly: OneCallHourly = {
      hourly: [
        {
          dt: Math.floor(Date.now() / 1000) + 3600,
          temp: 20,
          pressure: 1013,
          humidity: 60,
          wind_speed: 5,
          wind_deg: 180,
          wind_gust: 8,
          clouds: 20,
          pop: 0.1,
          weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
        },
        {
          dt: Math.floor(Date.now() / 1000) + 7200,
          temp: 22,
          pressure: 1012,
          humidity: 55,
          wind_speed: 6,
          wind_deg: 185,
          wind_gust: 9,
          clouds: 25,
          pop: 0.2,
          weather: [{ id: 801, main: 'Clouds', description: 'few clouds', icon: '02d' }],
        },
      ],
      timezone_offset: 0,
    };

    const mockForecast: Forecast3H = {
      list: [
        {
          dt: Math.floor(Date.now() / 1000),
          main: { temp: 25 },
          weather: [{ id: 800, description: 'clear sky', icon: '01d' }],
        },
      ],
      city: { name: 'Test City', country: 'Test Country', coord: { lat: 50, lon: 30 } },
    };

    render(<TemperatureChart hourly={mockHourly} forecast={mockForecast} />);
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
    expect(screen.getByTestId('line-chart')).toHaveAttribute('data-points', '2');
  });
});

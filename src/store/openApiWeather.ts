import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { CACHE_DURATION } from '@/lib/constants';
import type { ApiTag } from '@/types/api';

const BASE_URL = 'https://api.openweathermap.org';
const OWM_API_KEY = process.env.NEXT_PUBLIC_OWM_API_KEY as string;


const normCityKey = (name: string) => name.trim().toLowerCase();
const locKey = (lat: number, lon: number) => `${lat.toFixed(2)},${lon.toFixed(2)}`;

export type CurrentWeather = {
  id: number;
  name: string;
  coord: { lat: number; lon: number };
  dt: number;
  main: { 
    temp: number; 
    feels_like: number; 
    humidity: number; 
    pressure: number;
    temp_min: number;
    temp_max: number;
  };
  weather: { id: number; main: string; description: string; icon: string }[];
  wind: { speed: number; deg?: number };
  sys?: { country?: string };
  visibility?: number;
};

export type Forecast3H = {
  list: Array<{ dt: number; main: { temp: number }; weather: { id: number; description: string; icon: string }[] }>;
  city: { name: string; country: string; coord: { lat: number; lon: number } };
};

export type OneCallHourly = {
  timezone_offset: number;
  hourly: Array<{
    dt: number; 
    temp: number;
    pressure: number;
    humidity: number;
    wind_speed: number;
    wind_deg: number;
    wind_gust: number;
    clouds: number;
    pop: number;
    weather: { id: number; main?: string; description?: string; icon?: string }[];
  }>;
};

export const openWeatherApi = createApi({
  reducerPath: 'openWeatherApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  tagTypes: ['Current', 'Forecast', 'Hourly'],
  keepUnusedDataFor: CACHE_DURATION,
  refetchOnFocus: true,
  refetchOnReconnect: true,

  endpoints: (builder) => ({
    getCurrentByCity: builder.query<CurrentWeather, string>({
      query: (q) => ({
        url: '/data/2.5/weather',
        params: { q: q.trim(), units: 'metric', appid: OWM_API_KEY },
      }),
      serializeQueryArgs: ({ endpointName, queryArgs }) => `${endpointName}(${normCityKey(String(queryArgs))})`,
      providesTags: (result, _err, arg) => {
        const tags: ApiTag[] = [{ type: 'Current', id: normCityKey(String(arg)) }]
        if(result?.id) tags.push({ type: 'Current', id: `id:${result.id}` });
        if (result?.coord) {
          const key = locKey(result.coord.lat, result.coord.lon);
          tags.push({ type: 'Forecast', id: key }, { type: 'Hourly', id: key });
        }
        return tags;
      },
    }),
    getForecast3hByCoords: builder.query<Forecast3H, { lat: number; lon: number }>({
      query: ({ lat, lon }) => ({
        url: '/data/2.5/forecast',
        params: { lat, lon, units: 'metric', appid: OWM_API_KEY },
      }),
      serializeQueryArgs: ({ endpointName, queryArgs }) => `${endpointName}(${locKey(queryArgs.lat, queryArgs.lon)})`,
      providesTags: (_, _err, arg) => [{ type: 'Forecast', id: locKey(arg.lat, arg.lon) }],
    }),
    getHourlyByCoords: builder.query<OneCallHourly, { lat: number; lon: number }>({
      query: ({ lat, lon }) => ({
        url: '/data/3.0/onecall',
        params: {
          lat, lon, units: 'metric',
          exclude: 'current,minutely,daily,alerts',
          appid: OWM_API_KEY,
        },
      }),
      serializeQueryArgs: ({ endpointName, queryArgs }) => `${endpointName}(${locKey(queryArgs.lat, queryArgs.lon)})`,
      providesTags: (_, _err, arg) => [{ type: 'Hourly', id: locKey(arg.lat, arg.lon) }],
    }),
  }),
});

export const { useGetCurrentByCityQuery, useGetForecast3hByCoordsQuery, useGetHourlyByCoordsQuery } = openWeatherApi;
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { City } from '@/types';

type CitiesState = { items: City[] };

const initialState: CitiesState = { items: [] };

const citiesSlice = createSlice({
  name: 'cities',
  initialState,
  reducers: {
    addCity(state, action: PayloadAction<string>) {
      const name = action.payload.trim();
      if (!name) return;
      const exists = state.items.some((c) => c.name.toLowerCase() === name.toLowerCase());
      if (!exists) state.items.push({ name, sys: { country: '' } });
    },
    removeCity(state, action: PayloadAction<string>) {
      state.items = state.items.filter((c) => c.name.toLowerCase() !== action.payload.toLowerCase());
    },
    setCities(state, action: PayloadAction<City[]>) {
      state.items = Array.isArray(action.payload)
        ? action.payload.filter((c) => typeof c?.name === 'string').slice(0, 50)
        : [];
    },
    updateCityData(state, action: PayloadAction<{ name: string; country: string }>) {
      const city = state.items.find((c) => c.name.toLowerCase() === action.payload.name.toLowerCase());
      if (city) {
        if (!city.sys) {
          city.sys = { country: action.payload.country };
        } else {
          city.sys.country = action.payload.country;
        }
      }
    },
  },
});

export const { addCity, removeCity, setCities, updateCityData } = citiesSlice.actions;
export default citiesSlice.reducer;
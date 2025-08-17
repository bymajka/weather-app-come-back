export type City = { name: string };
const KEY = 'weather_cities_v1';
const THEME_KEY = 'weather_theme_v1';

export function loadCities(): City[] {
  try {
    const stored = localStorage.getItem(KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveCities(cities: City[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(cities));
  } catch {
    // Ignore storage errors
    // TODO: add error logging
  }
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    return stored === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage errors
    // TODO: add error logging
  }
}
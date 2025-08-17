export const useGetCurrentByCityQuery = jest.fn();
export const openWeatherApi = {
  usePrefetch: jest.fn(() => jest.fn()),
  util: {
    invalidateTags: jest.fn(),
  },
};

export const addCity = jest.fn();
export const removeCity = jest.fn();

export const toggleTheme = jest.fn();
export const setTheme = jest.fn();

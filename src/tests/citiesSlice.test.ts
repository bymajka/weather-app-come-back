import reducer, { addCity, removeCity } from '@/store/citiesSlice';

describe('citiesSlice', () => {
  it('adds a city (unique, case-insensitive)', () => {
    const state = reducer({ items: [] }, addCity('Kyiv'));
    expect(state.items).toEqual([{ name: 'Kyiv', sys: { country: '' } }]);

    const state2 = reducer(state, addCity('kyiv'));
    expect(state2.items).toHaveLength(1);
  });

  it('removes a city', () => {
    const state = reducer({ items: [{ name: 'Kyiv', sys: { country: '' } }, { name: 'Lviv', sys: { country: '' } }] }, removeCity('kyiv'));
    expect(state.items).toEqual([{ name: 'Lviv', sys: { country: '' } }]);
  });
});
import reducer, { toggleTheme, setTheme } from '@/store/themeSlice';

describe('themeSlice', () => {
  it('should have light theme as initial state', () => {
    const initialState = reducer(undefined, { type: 'unknown' });
    expect(initialState.current).toBe('light');
  });

  it('should toggle theme from light to dark', () => {
    const initialState = { current: 'light' as const };
    const newState = reducer(initialState, toggleTheme());
    expect(newState.current).toBe('dark');
  });

  it('should toggle theme from dark to light', () => {
    const initialState = { current: 'dark' as const };
    const newState = reducer(initialState, toggleTheme());
    expect(newState.current).toBe('light');
  });

  it('should set theme to specific value', () => {
    const initialState = { current: 'light' as const };
    const newState = reducer(initialState, setTheme('dark'));
    expect(newState.current).toBe('dark');
  });

  it('should handle multiple toggle operations', () => {
    let state = { current: 'light' as const };
    
    state = reducer(state, toggleTheme());
    expect(state.current).toBe('dark');
    
    state = reducer(state, toggleTheme());
    expect(state.current).toBe('light');
    
    state = reducer(state, toggleTheme());
    expect(state.current).toBe('dark');
  });
});

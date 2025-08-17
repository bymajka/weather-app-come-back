'use client';

import { useSelector, useDispatch } from 'react-redux';
import { Button } from 'antd';
import { Sun, Moon } from 'lucide-react';
import { RootState } from '@/store';
import { toggleTheme } from '@/store/themeSlice';
import styles from './ThemeToggle.module.scss';

export default function ThemeToggle() {
  const dispatch = useDispatch();
  const theme = useSelector((state: RootState) => state.theme.current);

  const handleToggle = () => {
    dispatch(toggleTheme());
  };

  return (
    <Button
      type="text"
      size="large"
      icon={theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
      onClick={handleToggle}
      className={styles.themeToggle}
      title={theme === 'light' ? 'Перемкнути на темну тему' : 'Перемкнути на світлу тему'}
    />
  );
}

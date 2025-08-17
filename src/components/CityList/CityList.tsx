'use client';

import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import CityCard from '../CityCard/CityCard';
import styles from './CityList.module.scss';
import { Empty, Spin } from 'antd';
import { MapPin } from "lucide-react";
export default function CityList() {
  const [hydrated, setHydrated] = useState(false);
  const cities = useSelector((s: RootState) => s.cities.items);

  useEffect(() => { setHydrated(true); }, []);

  if (!hydrated) {
    return (
      <div className={styles.loadingContainer}>
        <Spin size="large" />
        <span className={styles.loadingText}>Завантаження...</span>
      </div>
    )
  }

  if (!cities.length) {
    return (
      <div className={styles.emptyState}>
        <Empty
          image={<MapPin size={48} />}
          description={
            <div>
              <h3>Поки що немає міст</h3>
              <p>Додайте перше місто, щоб почати відстежувати погоду</p>
            </div>
          }
        />
      </div>
    )
  }

  return (
    <div className={styles.cityGrid}>
      {cities.map((c, index) => (
        <div key={c.name.toLowerCase()} className="fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
          <CityCard name={c.name} country={c.sys?.country || ''} />
        </div>
      ))}
    </div>
  )
}
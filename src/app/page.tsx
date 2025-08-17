'use client';

import CityList from '@/components/CityList/CityList';
import AddCityForm from '@/components/AddCityForm/AddCityForm';
import ThemeToggle from '@/components/ThemeToggle/ThemeToggle';
import styles from './home.module.scss';
import {Sun, Cloud, CloudRain} from "lucide-react";

export default function HomePage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.headerTop}>
            <div className={styles.weatherIcons}>
              <Sun size={40} className={`${styles.icon} ${styles.sun} weather-float`} style={{ animationDelay: "0s" }} />
              <Cloud className={`${styles.icon} ${styles.cloud} weather-float`} style={{ animationDelay: "1s" }} />
              <CloudRain className={`${styles.icon} ${styles.rain} weather-float`} style={{ animationDelay: "2s" }} />
            </div>
          </div>
          <h1 className={styles.title}>Погода у містах</h1>
          <p className={styles.subtitle}>
            Відстежуйте погодні умови у ваших улюблених містах з красивими графіками та детальними прогнозами
          </p>
        </header>

        <div className={styles.content}>
        <section className={`${styles.section} fade-in-up`}>
            <h2 className={styles.sectionTitle}>
              <div className={styles.accent}></div>
              Додати нове місто
            </h2>
            <AddCityForm />
          </section>
          
          <section className={`${styles.section} fade-in-up`} style={{ animationDelay: "0.2s" }}>
            <h2 className={styles.sectionTitle}>
              <div className={styles.accent}></div>
              Ваші міста
            </h2>
            <CityList />
          </section>
        </div>
      </div>
      <ThemeToggle />
    </main>
  );
}
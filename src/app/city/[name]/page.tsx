"use client"

import { useParams, useRouter } from "next/navigation"
import {
  useGetCurrentByCityQuery,
  useGetForecast3hByCoordsQuery,
  useGetHourlyByCoordsQuery,
} from "@/store/openApiWeather"
import { Button, Card, Spin, Row, Col, Statistic, Tag, Divider } from "antd"
import { ArrowLeft, RefreshCw, Thermometer, Eye, Droplets, Wind, Gauge } from "lucide-react"
import TemperatureChart from "@/components/TemperatureChart/TemperatureChart"
import ThemeToggle from "@/components/ThemeToggle/ThemeToggle"
import styles from "./city.module.scss"
import type { ApiTag } from "@/types/api";
import { CACHE_DURATION } from "@/lib/constants"
import { openWeatherApi } from "@/store/openApiWeather"
import { useDispatch } from "react-redux"
import WeatherIcon from "@/components/WeatherIcon"

const normCityKey = (name: string) => name.trim().toLowerCase();
const locKey = (lat: number, lon: number) => `${lat.toFixed(2)},${lon.toFixed(2)}`;

export default function CityDetailPage() {
  const dispatch = useDispatch()
  const router = useRouter()
  const { name } = useParams<{ name: string }>()
  const { data: current, isFetching: loadingCurrent } = useGetCurrentByCityQuery(name, 
    {refetchOnMountOrArgChange: CACHE_DURATION}
  );

  const coords = current?.coord ? { lat: current.coord.lat, lon: current.coord.lon } : undefined
  const { data: forecast } = useGetForecast3hByCoordsQuery(coords as { lat: number; lon: number }, { skip: !coords, refetchOnMountOrArgChange: CACHE_DURATION })
  const { data: hourly } = useGetHourlyByCoordsQuery(coords as { lat: number; lon: number }, { skip: !coords, refetchOnMountOrArgChange: CACHE_DURATION })

  const handleRefreshhAll = () => {
    const tags: ApiTag[] = [{ type: 'Current', id: normCityKey(name) }];
    if (current?.coord) {
      const key = locKey(current.coord.lat, current.coord.lon);
      tags.push({ type: 'Forecast', id: key }, { type: 'Hourly', id: key });
    }
    dispatch(openWeatherApi.util.invalidateTags(tags));
  }

  if (loadingCurrent)
    return (
      <div className={styles.loader}>
        <Spin size="large" />
        <p className={styles.loadingText}>Завантаження даних про погоду...</p>
      </div>
    )

  if (!current)
    return (
      <div className={styles.container__empty}>
        <Card className={styles.errorCard}>
          <div className={styles.errorContent}>
            <h2>Місто не знайдено</h2>
            <p>Перевірте правильність назви міста та спробуйте ще раз</p>
            <Button type="primary" onClick={() => router.back()}>
              Повернутися назад
            </Button>
          </div>
        </Card>
      </div>
    )

  const weatherCondition = current.weather[0];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerTop}>
          <Button type="text" icon={<ArrowLeft />} onClick={() => router.back()} className={styles.backButton}>
            Назад
          </Button>
          <ThemeToggle />
        </div>

        <div className={styles.cityInfo}>
          <div className={styles.cityHeader}>
            <WeatherIcon code={weatherCondition.icon} alt={weatherCondition.description} />
            <div>
              <h1 className={styles.cityName}>{current.name}</h1>
              <p className={styles.countryName}>{current.sys?.country}</p>
            </div>
          </div>

          <div className={styles.mainTemp}>
            <span className={styles.temperature}>{Math.round(current.main.temp)}°</span>
            <div className={styles.tempDetails}>
              <p className={styles.feelsLike}>Відчувається як {Math.round(current.main.feels_like)}°C</p>
              <Tag color="blue" className={styles.weatherTag}>
                {weatherCondition.description}
              </Tag>
            </div>
          </div>
        </div>

        <Button
          type="primary"
          icon={<RefreshCw />}
          onClick={handleRefreshhAll}
          loading={loadingCurrent}
          className={styles.refreshButton}
        >
          Оновити
        </Button>
      </div>

      <Row gutter={[16, 16]} className={styles.detailsGrid}>
        <Col xs={12} sm={8} md={6}>
          <Card className={styles.detailCard}>
            <Statistic
              title="Вологість"
              value={current.main.humidity}
              suffix="%"
              prefix={<Droplets className={styles.cardIcon} />}
            />
          </Card>
        </Col>

        <Col xs={12} sm={8} md={6}>
          <Card className={styles.detailCard}>
            <Statistic
              title="Швидкість вітру"
              value={current.wind?.speed || 0}
              suffix="м/с"
              prefix={<Wind className={styles.cardIcon} />}
            />
          </Card>
        </Col>

        <Col xs={12} sm={8} md={6}>
          <Card className={styles.detailCard}>
            <Statistic
              title="Тиск"
              value={current.main?.pressure}
              suffix="гПа"
              prefix={<Gauge className={styles.cardIcon} />}
            />
          </Card>
        </Col>

        <Col xs={12} sm={8} md={6}>
          <Card className={styles.detailCard}>
            <Statistic
              title="Видимість"
              value={current.visibility ? (current.visibility / 1000).toFixed(1) : "N/A"}
              suffix="км"
              prefix={<Eye className={styles.cardIcon} />}
            />
          </Card>
        </Col>
      </Row>

      <Card className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <Thermometer className={styles.chartIcon} />
          <div>
            <h3 className={styles.chartTitle}>Прогноз температури</h3>
            <p className={styles.chartSubtitle}>Погодинні дані та 3-годинний прогноз</p>
          </div>
        </div>
        <Divider />
        <div className={styles.chartContainer}>
          <TemperatureChart forecast={forecast} hourly={hourly} />
        </div>
      </Card>
    </div>
  )
}

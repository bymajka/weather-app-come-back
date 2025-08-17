"use client"

import Link from "next/link"
import { useDispatch } from "react-redux"
import { removeCity } from "@/store/citiesSlice"
import { useGetCurrentByCityQuery } from "@/store/openApiWeather"
import { Card, Button, Skeleton, Divider, App, Space, Result } from "antd"
import { RefreshCw, Trash2, ArrowRight, Eye, Droplets } from "lucide-react"
import WeatherIcon from "../WeatherIcon";
import styles from "./CityCard.module.scss";
import { CACHE_DURATION } from "@/lib/constants";
import { openWeatherApi } from "@/store/openApiWeather";
import { useEffect, useRef } from "react"
import type { ApiError, ApiTag } from "@/types/api";

const normCityKey = (name: string) => name.trim().toLowerCase();
const locKey = (lat: number, lon: number) => `${lat.toFixed(2)},${lon.toFixed(2)}`;

export default function CityCard({ name, country }: { name: string, country: string }) {
  const dispatch = useDispatch()
  const {notification} = App.useApp();
  const lastErrorSig = useRef<string | null>(null);
  
  const { data, isFetching, isError, error, refetch } = useGetCurrentByCityQuery(name, {
    refetchOnMountOrArgChange: CACHE_DURATION,
  })

  const prefetchForecast = openWeatherApi.usePrefetch('getForecast3hByCoords');
  const prefetchHourly = openWeatherApi.usePrefetch('getHourlyByCoords');

  useEffect(() => {
    if(!data?.coord) return;
    const args ={ lat: data.coord.lat, lon: data.coord.lon }
    prefetchForecast(args, { force: false });
    prefetchHourly(args, { force: false });
  }, [data?.coord, prefetchForecast, prefetchHourly]);

  useEffect(() => {
    if (!isError) return;
    const fe = error as ApiError | undefined;
    const status = typeof fe?.status === "number" ? fe.status : undefined;
    const apiMsg = fe?.data?.message ? String(fe.data.message) : undefined;
    const sig = `${name}:${status}:${apiMsg ?? ""}`;
    if (lastErrorSig.current === sig) return;
    lastErrorSig.current = sig;

    if (status === 404) {
      notification.warning({
        message: "Місто не знайдено",
        description: `${name} не знайдено в OpenWeather`,
        placement: "bottomRight",
      });
    } else if (status === 401) {
      notification.error({
        message: "401: Доступ до API відхилено",
        description: "Перевірте API ключ або підписку One Call 3.0.",
        placement: "bottomRight",
      });
    } else {
      notification.error({
        message: "Помилка завантаження погоди",
        description: apiMsg || "Спробуйте ще раз або видаліть місто.",
        placement: "bottomRight",
      });
    }
  }, [isError, error, name, notification]);

  const handleRefreshAll = () => {
    const tags: ApiTag[] = [{ type: 'Current', id: normCityKey(name) }];
    if (data?.coord) {
      const key = locKey(data.coord.lat, data.coord.lon);
      tags.push({ type: 'Forecast', id: key }, { type: 'Hourly', id: key });
    }
    dispatch(openWeatherApi.util.invalidateTags(tags));
  }

  const renderError = () => {
    const fe = error as ApiError | undefined;
    const status = typeof fe?.status === "number" ? fe.status : undefined;
    const apiMsg = fe?.data?.message ? String(fe.data.message) : undefined;

    const title = status === 404 ? "Місто не знайдено" : "Не вдалося завантажити погоду";
    const subTitle = status === 401
      ? "Немає доступу до API (401). Перевір ключ OpenWeather або підписку на One Call 3.0."
      : apiMsg || "Спробуйте оновити або видалити місто.";

    return (
      <Result
        status={status === 404 ? "warning" : "error"}
        title={title}
        subTitle={subTitle}
        style={{ padding: "var(--spacing-md) !important" }}
        extra={
          <Space>
            <Button onClick={() => (data ? handleRefreshAll() : refetch())} icon={<RefreshCw size={16} />}>Повторити</Button>
            <Button danger onClick={() => dispatch(removeCity(name))} icon={<Trash2 size={16} />}>Видалити</Button>
          </Space>
        }
      />
    );
  };

  const cardActions = [
    <Button
      key="refresh"
      type="text"
      size="small"
      onClick={handleRefreshAll}
      loading={isFetching}
      icon={<RefreshCw size={16} />}
      className={styles.actionButton}
    />,
    <Button
      key="delete"
      type="text"
      size="small"
      danger
      onClick={() => dispatch(removeCity(name))}
      icon={<Trash2 size={16} />}
      className={styles.actionButton}
    />,
  ]

  return (
    <Card className={styles.cityCard} actions={cardActions} hoverable>
      <div className={styles.cardHeader}>
        <div className={styles.cityInfo}>
          <h3 className={styles.cityName}>{name}</h3>
          <span className={styles.country}>{country}</span>
        </div>

        {data && (
          <div className={styles.temperature}>
            <span className={styles.tempValue}>{Math.round(data.main.temp)}°</span>
            <div className={`${styles.weatherIcon} weather-float`}>
              <WeatherIcon code={data.weather?.[0]?.icon} alt={data.weather?.[0]?.description} />
            </div>
          </div>
        )}
      </div>

      {isError ? renderError() : !data ? (
        <Skeleton active paragraph={{ rows: 3 }} />
      ) : (
        <>
          <div className={styles.weatherDescription}>
            <p className={styles.description}>{data.weather?.[0]?.description}</p>
          </div>

          <Divider className={styles.divider} />

          <div className={styles.weatherDetails}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Відчувається</span>
              <span className={styles.detailValue}>{Math.round(data.main.feels_like)}°C</span>
            </div>
            <div className={styles.detailItem}>
              <Droplets size={16} />
              <span className={styles.detailLabel}>Вологість</span>
              <span className={styles.detailValue}>{data.main.humidity}%</span>
            </div>
          </div>

          <Link href={`/city/${encodeURIComponent(name)}`}>
            <Button type="default" block icon={<Eye size={16} />} className={styles.detailsButton}>
              Детальніше
              <ArrowRight size={16} />
            </Button>
          </Link>
        </>
      )}
    </Card>
  )
}

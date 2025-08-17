"use client"

import dayjs from "dayjs"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import styles from "./TemperatureChart.module.scss"
import { Forecast3H, OneCallHourly } from "@/store/openApiWeather"

export default function TemperatureChart({
  forecast,
  hourly,
}: { forecast?: Forecast3H; hourly?: OneCallHourly }) {
  const today = dayjs()

  if (hourly?.hourly?.length) {
    const offset = hourly.timezone_offset || 0 
    const now = dayjs();
    const end = now.add(24, 'hour');
    const series = hourly.hourly
  .filter(h => {
    const t = dayjs.unix(h.dt + offset);
    return t.isAfter(now) && t.isBefore(end);
  })
  .map(h => ({
    time: dayjs.unix(h.dt + offset).format('HH:mm'),
    temp: Math.round(h.temp),
  }));

    if (!series.length) return <div className={styles.emptyState}>Немає даних на сьогодні</div>

    return (
      <div className={styles.chartContainer}>
        <ResponsiveContainer className={styles.responsiveContainer}>
          <LineChart data={series} margin={{ left: 12, right: 12, top: 8, bottom: 8 }} className={styles.lineChart}>
            <XAxis dataKey="time" tickMargin={8} />
            <YAxis width={36} />
            <Tooltip />
            <Line type="monotone" dataKey="temp" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    )
  }

  // Fallback: raw 3-hour buckets from 5-day/3h API 
  if (forecast?.list?.length) {
    const series = forecast.list
      .filter((it: Forecast3H['list'][number]) => dayjs.unix(it.dt).isSame(today, "day"))
      .map((it: Forecast3H['list'][number]) => ({ time: dayjs.unix(it.dt).format("HH:mm"), temp: Math.round(it.main.temp) }))

    if (!series.length) return <div className={styles.emptyState}>Немає даних на сьогодні</div>

    return (
      <div className={styles.chartContainer}>
        <ResponsiveContainer className={styles.responsiveContainer}>
          <LineChart data={series} margin={{ left: 12, right: 12, top: 8, bottom: 8 }} className={styles.lineChart}>
            <XAxis dataKey="time" tickMargin={8} />
            <YAxis width={36} />
            <Tooltip />
            <Line type="monotone" dataKey="temp" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    )
  }

  return <div className={styles.emptyState}>Немає даних на сьогодні</div>
}

"use client"

import { Cloud, Sun, CloudRain, CloudSnow, Zap, Eye, Wind } from "lucide-react"
import styles from "./WeatherIcon.module.scss"

interface WeatherIconProps {
  code?: string
  alt?: string
  className?: string
}

export default function WeatherIcon({ code, alt, className = "w-8 h-8" }: WeatherIconProps) {
  const getWeatherIcon = (code: string) => {
    const iconCode = code?.substring(0, 2)

    switch (iconCode) {
      case "01":
        return <Sun className={className} />
      case "02":
      case "03":
      case "04":
        return <Cloud className={className} />
      case "09":
      case "10":
        return <CloudRain className={className} />
      case "11":
        return <Zap className={className} />
      case "13":
        return <CloudSnow className={className} />
      case "50":
        return <Eye className={className} />
      default:
        return <Sun className={className} />
    }
  }

  const getWeatherIconClass = (code: string) => {
    const iconCode = code?.substring(0, 2)

    switch (iconCode) {
      case "01":
        return styles.sun
      case "02":
      case "03":
      case "04":
        return styles.cloud
      case "09":
      case "10":
        return styles.rain
      case "11":
        return styles.thunder
      case "13":
        return styles.snow
      case "50":
        return styles.fog
      default:
        return styles.sun
    }
  }

  if (!code) {
    return (
      <div className={`${styles.weatherIcon} ${styles.default}`} title={alt} data-testid="weather-icon">
        <Wind className={className} />
      </div>
    )
  }

  return (
    <div className={`${styles.weatherIcon} ${getWeatherIconClass(code)}`} title={alt} data-testid="weather-icon">
      {getWeatherIcon(code)}
    </div>
  )
}

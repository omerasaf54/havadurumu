import { useEffect, useState } from "react";
import TempGraph from "./tempGraphic";

const ikonlar = (iconCode) => {
  const kod = iconCode?.slice(0, 2);
  const gece = iconCode?.endsWith("n");
  const map = {
    "01": gece ? "/animated/night.svg" : "/animated/day.svg",
    "02": gece ? "/animated/cloudy-night-1.svg" : "/animated/cloudy-day-1.svg",
    "03": "/animated/cloudy.svg",
    "04": "/animated/cloudy.svg",
    "09": "/animated/rainy-5.svg",
    "10": gece ? "/animated/rainy-6.svg" : "/animated/rainy-3.svg",
    "11": "/animated/thunder.svg",
    "13": "/animated/snowy-3.svg",
    "50": "/animated/cloudy.svg",
  };
  return map[kod] || "/animated/day.svg";
};

const LocationCard = ({ data, hourly = [] }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!data) return null;

  const timeStr = time.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
  const dateStr = time.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className="lokasyon-kart">
      <div className="lokasyon-top">
        <div className="lokasyon-sol">
          <div className="lokasyon-sehir-row">
            <span>📍</span>
            <span className="lokasyon-sehir">{data.name}, {data.sys.country}</span>
          </div>
          <div className="lokasyon-ana-satir">
            <img src={ikonlar(data.weather[0].icon)} alt="" className="lokasyon-ikon" />
            <span className="lokasyon-derece">{Math.round(data.main.temp)}°C</span>
          </div>
          <div className="lokasyon-meta">
            <span>
              <img src="/animated/rainy-1.svg" className="kart-ikonu" alt="" />
              {data.rain ? (data.rain["1h"] || 0) : 0} mm
            </span>
            <span>
              <img src="/animated/humidity.svg" className="kart-ikonu" alt="" />
              {data.main.humidity}%
            </span>
            <span>
              <img src="/animated/wind.svg" className="kart-ikonu" alt="" />
              {Math.round(data.wind.speed * 3.6)} km/h
            </span>
          </div>
        </div>
        <div className="lokasyon-sag">
          <p className="lokasyon-zaman">{timeStr}</p>
          <p className="lokasyon-gun">{dateStr}</p>
          <p className="lokasyon-aciklama">{data.weather[0].description}</p>
        </div>
      </div>

      <TempGraph hourly={hourly} />
    </div>
  );
};

export default LocationCard;
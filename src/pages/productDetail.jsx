import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Loading from "../components/loading";
import { getWeatherByCity, getForecastByCity } from "../services/api";
import { useFavorites } from "../contexts/favoriteContext";
import TempGraph from "../components/tempGraphic";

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

const ProductDetail = () => {
  const { cityName } = useParams();
  const navigate = useNavigate();
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [hourly, setHourly] = useState([]);
  const [activeTab, setActiveTab] = useState("hourly");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { favorilereEkle, favorilerdenCikar, favoriDurumu } = useFavorites();
  const favorite = weather ? favoriDurumu(weather.name) : false;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [weatherData, forecastData] = await Promise.all([
          getWeatherByCity(cityName),
          getForecastByCity(cityName),
        ]);
        setWeather(weatherData);
        setHourly(forecastData.list.slice(0, 8));

        const dailyMap = {};
        forecastData.list.forEach((item) => {
          const date = item.dt_txt.split(" ")[0];
          if (!dailyMap[date]) {
            dailyMap[date] = {
              ...item,
              temps: [item.main.temp],
            };
          } else {
            dailyMap[date].temps.push(item.main.temp);
            if (item.dt_txt.includes("12:00:00")) {
              dailyMap[date].weather = item.weather;
              dailyMap[date].dt_txt = item.dt_txt;
            }
          }
        });

        const dailyList = Object.values(dailyMap)
          .slice(1, 6)
          .map((day) => ({
            ...day,
            realMax: Math.round(Math.max(...day.temps)),
            realMin: Math.round(Math.min(...day.temps)),
          }));

        setForecast(dailyList);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [cityName]);

  const formatDate = (dt) =>
    new Date(dt * 1000).toLocaleDateString("tr-TR", {
      weekday: "long", day: "numeric", month: "long",
    });

  const formatDay = (dtTxt) =>
    new Date(dtTxt).toLocaleDateString("tr-TR", {
      weekday: "short", day: "numeric", month: "short",
    });

  if (loading) return <Loading />;
  if (error) return (
    <div className="detail-page">
      <button className="geri-butonu" onClick={() => navigate(-1)}>← Geri</button>
      <div className="error-alani">
        <span className="error-ikonu">⚠️</span>
        <p className="error-metni">{error}</p>
      </div>
    </div>
  );

  return (
    <div className="detail-page">
      <button className="geri-butonu" onClick={() => navigate(-1)}>← Geri</button>

      {weather && (
        <>
          <div className="detayli-alan">
            <div className="detayli-baslik">
              <div>
                <h1 className="detayli-sehir">{weather.name}</h1>
                <p className="detayli-ulke">{weather.sys.country} • {formatDate(weather.dt)}</p>
                <p className="detayli-aciklama">{weather.weather[0].description}</p>
              </div>
              <button
                className={`favori-butonu-large ${favorite ? "active" : ""}`}
                onClick={() => favorite ? favorilerdenCikar(weather.name) : favorilereEkle(weather)}
              >
                {favorite ? "♥ Favorilerden Çıkar" : "♡ Favorilere Ekle"}
              </button>
            </div>

            <div className="detayli">
              <img src={ikonlar(weather.weather[0].icon)} alt="" className="detayli-hava-ikonu" />
              <span className="detayli-derece">{Math.round(weather.main.temp)}°C</span>
            </div>

            <div className="detayli-istatistik">
              <div className="istatistik-oge"> 
                <img src="/animated/thermometer.svg" className="kart-ikonu" alt="" />
                <span className="istatistik-aciklama">Hissedilen</span>
                <span className="istatistik-deger">{Math.round(weather.main.feels_like)}°C</span>
              </div>
              <div className="istatistik-oge">
                <img src="/animated/humidity.svg" className="kart-ikonu" alt="" />
                <span className="istatistik-aciklama">Nem</span>
                <span className="istatistik-deger">{weather.main.humidity}%</span>
              </div>
              <div className="istatistik-oge">
                <img src="/animated/wind.svg" className="kart-ikonu" alt="" />
                <span className="istatistik-aciklama">Rüzgar</span>
                <span className="istatistik-deger">{Math.round(weather.wind.speed)} m/s</span>
              </div>
              <div className="istatistik-oge">
                <img src="/other/min.svg" className="kart-ikonu" alt="" />
                <span className="istatistik-aciklama">Min</span>
                <span className="istatistik-deger">{Math.round(forecast[0]?.realMin || weather.main.temp_min)}°C</span>
              </div>
              <div className="istatistik-oge">
                <img src="/other/max.svg" className="kart-ikonu" alt="" />
                <span className="istatistik-aciklama">Max</span>
                <span className="istatistik-deger">{Math.round(forecast[0]?.realMax || weather.main.temp_max)}°C</span>
              </div>
              <div className="istatistik-oge">
                <img src="/other/pressure.svg" className="kart-ikonu" alt="" />
                <span className="istatistik-aciklama">Basınç</span>
                <span className="istatistik-deger">{weather.main.pressure} hPa</span>
              </div>
            </div>
          </div>

          <div className="tahmin-bolumu">
            <div className="tahmin-sekmeleri">
              <button
                className={`tahmin-sekmesi ${activeTab === "hourly" ? "active" : ""}`}
                onClick={() => setActiveTab("hourly")}
              >
                Saatlik (24 Saat)
              </button>
              <button
                className={`tahmin-sekmesi ${activeTab === "daily" ? "active" : ""}`}
                onClick={() => setActiveTab("daily")}
              >
                5 Günlük
              </button>
            </div>

            {activeTab === "hourly" && <TempGraph hourly={hourly} />}

            {activeTab === "daily" && (
              <div className="tahmin-tablo">
                {forecast.map((day) => (
                  <div key={day.dt} className="tahmin-kart">
                    <p className="tahmin-zamani">{formatDay(day.dt_txt)}</p>
                    <img src={ikonlar(day.weather[0].icon)} alt="" className="tahmin-ikon" />
                    <div className="forecast-temps">
                      <span className="tahmin-derece-max">{day.realMax}°</span>
                      <span className="tahmin-derece-min">{day.realMin}°</span>
                    </div>
                    <p className="tahmin-aciklama">{day.weather[0].description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default ProductDetail;
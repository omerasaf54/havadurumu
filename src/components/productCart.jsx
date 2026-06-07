import { useNavigate } from "react-router-dom";
import { useFavorites } from "../contexts/favoriteContext";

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

const ProductCart = ({ data }) => {
    const navigate = useNavigate();
    const { favorilereEkle, favorilerdenCikar, favoriDurumu } = useFavorites();
    const favorite = favoriDurumu(data.name);

    const handleFavorite = (e) => {
        e.stopPropagation();
        favorite ? favorilerdenCikar(data.name) : favorilereEkle(data);
    };

    return (
        <div className="havadurumu-karti" onClick={() => navigate(`/city/${data.name}`)}>
            <div className="kart-basligi">
                <div>
                    <h3 className="sehir-ismi">{data.name}</h3>
                    <p className="sehir">{data.sys.country}</p>
                </div>
                <button className={`favori-butonu ${favorite ? "active" : ""}`} onClick={handleFavorite}>
                    {favorite ? "♥" : "♡"}
                </button>
            </div>
            <div className="kart-boyutu">
                <img
                    src={ikonlar(data.weather[0].icon)}
                    alt={data.weather[0].description}
                    className="hava-ikonu"
                />
                <div className="temp-info">
                    <span className="derece">{Math.round(data.main.temp)}°C</span>
                    <span className="aciklama">{data.weather[0].description}</span>
                </div>
            </div>
            <div className="kart-altbasligi">
                <span>
                    <img src="/animated/humidity.svg" className="kart-ikonu" alt="" />
                    {data.main.humidity}%
                </span>
                <span>
                    <img src="/animated/wind.svg" className="kart-ikonu" alt="" />
                    {Math.round(data.wind.speed)} m/s
                </span>
                <span>
                    <img src="/animated/thermometer.svg" className="kart-ikonu" alt="" />
                    Hissedilen: {Math.round(data.main.feels_like)}°C
                </span>
            </div>
        </div>
    );
};

export default ProductCart;
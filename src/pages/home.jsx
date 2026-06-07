import { useState, useEffect } from "react";
import SearchBar from "../components/searchBar";
import ProductCart from "../components/productCart";
import Loading from "../components/loading";
import {
  getWeatherByCity,
  getForecastByCoords,
  getWeatherByCoords
} from "../services/api";
import LocationCard from "../components/locationCart";

const populerSehirler = ["Istanbul", "Ankara", "Izmir", "Bursa", "Antalya", "Trabzon"];

const Bolgeler = [
  { name: "Marmara Bölgesi", cities: ["Istanbul", "Bursa", "Tekirdag", "Edirne", "Canakkale", "Kocaeli", "Sakarya", "Balikesir", "Yalova", "Bilecik", "Kirklareli"] },
  { name: "Ege Bölgesi", cities: ["Izmir", "Manisa", "Aydin", "Mugla", "Denizli", "Usak", "Afyonkarahisar", "Kutahya"] },
  { name: "Akdeniz Bölgesi", cities: ["Antalya", "Adana", "Mersin", "Hatay", "Isparta", "Burdur", "Kahramanmaras", "Osmaniye"] },
  { name: "İç Anadolu Bölgesi", cities: ["Ankara", "Konya", "Kayseri", "Eskisehir", "Sivas", "Aksaray", "Kirikkale", "Nevsehir", "Karaman", "Yozgat", "Cankiri", "Kirsehir", "Nigde"] },
  { name: "Karadeniz Bölgesi", cities: ["Trabzon", "Samsun", "Bolu", "Ordu", "Giresun", "Rize", "Zonguldak", "Düzce", "Sinop", "Amasya", "Karabuk", "Kastamonu", "Gümüşhane", "Bayburt", "Bartin", "Tokat", "Artvin", "Corum"] },
  { name: "Doğu Anadolu Bölgesi", cities: ["Erzurum", "Van", "Malatya", "Elazig", "Erzincan", "Agri", "Muş", "Bitlis", "Igdır", "Bingol", "Hakkari", "Tunceli", "Ardahan", "Kars"] },
  { name: "Güneydoğu Anadolu Bölgesi", cities: ["Gaziantep", "Sanliurfa", "Diyarbakir", "Mardin", "Sirnak", "Siirt", "Batman", "Adiyaman", "Kilis"] },
];

const dunyaSehirleri = [
  "London", "Paris", "Berlin", "Madrid", "Rome",
  "New York", "Los Angeles", "Tokyo", "Dubai", "Moscow",
  "Beijing", "Sydney", "Toronto", "Amsterdam", "Seoul",
];

const fetchCitiesSequentially = async (cities) => {
  const results = [];
  for (const city of cities) {
    try {
      const data = await getWeatherByCity(city);
      results.push(data);
      await new Promise((r) => setTimeout(r, 50));
    } catch (e) { }
  }
  return results;
};

const Home = () => {
  const [locationWeather, setLocationWeather] = useState(null);
  const [locationHourly, setLocationHourly] = useState([]);
  const [popularData, setPopularData] = useState([]);
  const [popularLoading, setPopularLoading] = useState(true);
  const [regionData, setRegionData] = useState({});
  const [regionLoading, setRegionLoading] = useState(true);
  const [worldData, setWorldData] = useState([]);
  const [worldLoading, setWorldLoading] = useState(true);
  const [searchResult, setSearchResult] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [filterText, setFilterText] = useState("");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const data = await getWeatherByCoords(latitude, longitude);
          setLocationWeather(data);
          const forecast = await getForecastByCoords(latitude, longitude);
          setLocationHourly(forecast.list.slice(0, 8));
        } catch (e) { }
      },
      () => { }
    );
  }, []);

  useEffect(() => {
    fetchCitiesSequentially(populerSehirler).then((results) => {
      setPopularData(results);
      setPopularLoading(false);
    });
  }, []);

  useEffect(() => {
    if (popularLoading) return;
    const fetchAll = async () => {
      const results = {};
      for (const region of Bolgeler) {
        results[region.name] = await fetchCitiesSequentially(region.cities);
        setRegionData({ ...results });
      }
      setRegionLoading(false);
    };
    fetchAll();
  }, [popularLoading]);

  useEffect(() => {
    if (regionLoading) return;
    fetchCitiesSequentially(dunyaSehirleri).then((results) => {
      setWorldData(results);
      setWorldLoading(false);
    });
  }, [regionLoading]);

  const handleSearch = async (city) => {
    setSearchLoading(true);
    setSearchError(null);
    setSearchResult(null);
    try {
      const data = await getWeatherByCity(city);
      setSearchResult(data);
    } catch (err) {
      setSearchError(err.message);
    }
    setSearchLoading(false);
  };

  const handleClearSearch = () => {
    setSearchResult(null);
    setSearchError(null);
  };

  return (
    <div className="home-page">
      <div className="giris-bolumu">
        <h1 className="giris-basligi">Hava Durumu</h1>
        <p className="giris-altbasligi">Türkiye ve dünyanın hava durumunu anlık takip edin</p>
        <SearchBar 
          onSearch={handleSearch} 
          onClear={handleClearSearch} 
          hasResult={!!searchResult || !!searchError} 
        />
      </div>

      {searchLoading && <Loading />}
      {searchError && (
        <div className="error-alani">
          <span className="error-ikonu">⚠️</span>
          <p className="error-metni">{searchError}</p>
        </div>
      )}
      {searchResult && (
        <div className="arama-sonuclari-alani">
          <h2 className="bolum-basligi">Arama Sonucu</h2>
          <div className="cards-grid single">
            <ProductCart data={searchResult} />
          </div>
        </div>
      )}

      {locationWeather && (
        <div className="konum-alani">
          <LocationCard data={locationWeather} hourly={locationHourly} />
        </div>
      )}

      <div className="populer-alani" id="popular">
        <div className="bolge-basligi">
          <img src="/other/star.svg" alt="Yıldız" className="turk-bayragi" />
          <h2 className="bolum-basligi">Popüler Şehirler</h2>
        </div>
        {popularLoading ? <Loading /> : (
          <div className="cards-grid">
            {popularData.map((city) => <ProductCart key={city.id} data={city} />)}
          </div>
        )}
      </div>

      <div className="bolge-alani" id="regions">
        <div className="bolge-basligi">
          <img src="/other/turkiye.svg" alt="Türkiye" className="turk-bayragi" />
          <h2 className="bolum-basligi">Türkiye Bölgeleri</h2>
        </div>

        <div className="bolge-menusu">
          {Bolgeler.map((region) => (
            <a
              key={region.name}
              href={`#${region.name.replace(/\s+/g, '-').toLowerCase()}`}
              className="bolge-ogesi"
            >
              {region.name}
            </a>
          ))}
        </div>

        {Bolgeler.map((region) => (
          <div
            key={region.name}
            id={region.name.replace(/\s+/g, '-').toLowerCase()}
            className="bolge-engeli"
          >
            <h3 className="bolge-basligi">{region.name}</h3>
            {!regionData[region.name] ? (
              <Loading />
            ) : (
              <div className="cards-grid">
                {regionData[region.name].map((city) => (
                  <ProductCart key={city.id} data={city} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="dunya-alani" id="world">
        <div className="bolge-basligi">
          <img src="/other/world.svg" alt="Türkiye" className="turk-bayragi" />
          <h2 className="bolum-basligi">Dünya Şehirleri</h2>
        </div>
        {worldLoading ? <Loading /> : (
          <div className="cards-grid">
            {worldData.map((city) => <ProductCart key={city.id} data={city} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
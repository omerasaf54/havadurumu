import { useState, useEffect, useRef } from "react";
import ProductCart from "../components/productCart";
import { getWeatherByCity } from "../services/api";

const gruplar = [
  {
    group: "Türkiye",
    svg: "/other/turkiye.svg",
    cities: [
      "Istanbul", "Ankara", "Izmir",
      "Adana", "Adiyaman", "Afyonkarahisar", "Agri", "Aksaray",
      "Amasya", "Antalya", "Ardahan", "Artvin", "Aydin",
      "Balikesir", "Bartin", "Batman", "Bayburt", "Bilecik",
      "Bingol", "Bitlis", "Bolu", "Burdur", "Bursa",
      "Canakkale", "Cankiri", "Corum", "Denizli", "Diyarbakir",
      "Duzce", "Edirne", "Elazig", "Erzincan", "Erzurum",
      "Eskisehir", "Gaziantep", "Giresun", "Gümüşhane", "Hakkari",
      "Hatay", "Igdir", "Isparta", "Kahramanmaras", "Karabuk",
      "Karaman", "Kars", "Kastamonu", "Kayseri", "Kilis",
      "Kirikkale", "Kirklareli", "Kirsehir", "Kocaeli", "Konya",
      "Kutahya", "Malatya", "Manisa", "Mardin", "Mersin",
      "Mugla", "Mus", "Nevsehir", "Nigde", "Ordu",
      "Osmaniye", "Rize", "Sakarya", "Samsun", "Sanliurfa",
      "Siirt", "Sinop", "Sivas", "Sirnak", "Tekirdag",
      "Tokat", "Trabzon", "Tunceli", "Usak", "Van",
      "Yalova", "Yozgat", "Zonguldak",
    ],
  },
  {
    group: "Avrupa",
    svg: "/other/europe.svg",
    cities: [
      "London", "Paris", "Berlin", "Madrid", "Rome",
      "Amsterdam", "Vienna", "Prague", "Warsaw", "Budapest",
      "Bucharest", "Sofia", "Athens", "Lisbon", "Brussels",
      "Stockholm", "Oslo", "Copenhagen", "Helsinki", "Dublin",
      "Zurich", "Munich", "Hamburg", "Barcelona", "Milan",
      "Kyiv", "Minsk", "Riga", "Tallinn", "Vilnius",
      "Zagreb", "Belgrade", "Sarajevo", "Skopje", "Tirana",
      "Ljubljana", "Bratislava",
    ],
  },
  {
    group: "Amerika",
    svg: "/other/usa.svg",
    cities: [
      "New York", "Los Angeles", "Chicago", "Houston", "Miami",
      "Toronto", "Montreal", "Vancouver", "Mexico City",
      "Sao Paulo", "Rio de Janeiro", "Buenos Aires", "Santiago",
      "Lima", "Bogota", "Caracas", "Quito", "Montevideo",
      "Havana", "Panama City", "Guatemala City", "Santo Domingo",
    ],
  },
  {
    group: "Asya",
    svg: "/other/asia.svg",
    cities: [
      "Tokyo", "Beijing", "Shanghai", "Seoul", "Bangkok",
      "Dubai", "Singapore", "Hong Kong", "Mumbai", "Delhi",
      "Jakarta", "Kuala Lumpur", "Manila", "Taipei", "Osaka",
      "Riyadh", "Tehran", "Baghdad", "Karachi", "Lahore",
      "Dhaka", "Kabul", "Tashkent", "Almaty", "Baku",
      "Tbilisi", "Yerevan", "Islamabad", "Hanoi", "Ulaanbaatar",
    ],
  },
  {
    group: "Afrika",
    svg: "/other/africa.svg",
    cities: [
      "Cairo", "Lagos", "Nairobi", "Casablanca", "Johannesburg",
      "Cape Town", "Addis Ababa", "Accra", "Dakar", "Tunis",
      "Algiers", "Tripoli", "Khartoum", "Kampala", "Abuja",
    ],
  },
  {
    group: "Okyanusya",
    svg: "/other/australia.svg",
    cities: [
      "Sydney", "Melbourne", "Brisbane", "Perth", "Auckland", "Wellington",
    ],
  },
];

const TOTAL = gruplar.reduce((a, g) => a + g.cities.length, 0);

const ProductList = () => {
  const [groupData, setGroupData] = useState(
    gruplar.reduce((acc, g) => ({ ...acc, [g.group]: [] }), {})
  );
  const [loading, setLoading] = useState(true);
  const [loadedCount, setLoadedCount] = useState(0);
  const [filterText, setFilterText] = useState("");
  const [tempFilter, setTempFilter] = useState("all");
  const [activeGroup, setActiveGroup] = useState("Türkiye");
  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    const fetchAll = async () => {
      setLoading(true);
      let count = 0;

      for (const group of gruplar) {
        for (const city of group.cities) {
          try {
            const data = await getWeatherByCity(city);
            setGroupData((prev) => ({
              ...prev,
              [group.group]: [...prev[group.group], data],
            }));
            count++;
            setLoadedCount(count);
          } catch (e) { }
          await new Promise((r) => setTimeout(r, 20));
        }
      }

      setLoading(false);
    };

    fetchAll();
  }, []);

  const currentCities = groupData[activeGroup] || [];

  const filtered = currentCities.filter((city) => {
    const matchText = city.name.toLowerCase().includes(filterText.toLowerCase());
    const matchTemp =
      tempFilter === "all" ? true :
        tempFilter === "cold" ? city.main.temp < 10 :
          tempFilter === "mild" ? city.main.temp >= 10 && city.main.temp < 25 :
            city.main.temp >= 25;
    return matchText && matchTemp;
  });

  return (
    <div className="citylist-page">
      <h1 className="sayfa-basligi">Dünya Şehirleri</h1>

      <div className="ilerleme-durumu">
        <div className="ilerleme-bari">
          <div className="ilerleme-cubugu" style={{ width: `${(loadedCount / TOTAL) * 100}%` }} />
        </div>
        <p className="ilerleme-metni">
          {loading ? `${loadedCount} / ${TOTAL} şehir yükleniyor...` : `${loadedCount} şehir yüklendi.`}
        </p>
      </div>

      <div className="sekme-grubu">
        {gruplar.map((g) => (
          <button
            key={g.group}
            className={`sekme ${activeGroup === g.group ? "active" : ""}`}
            onClick={() => setActiveGroup(g.group)}
          >
            <img src={g.svg} alt={g.group} className="ulkeler" />
            {g.group}
            <span className="grup-sayisi">{groupData[g.group].length}</span>
          </button>
        ))}
      </div>

      <div className="filtre">
        <input
          type="text"
          className="filtreleme-girisi"
          placeholder="Şehir ara..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
        />
        <div className="derece-filtreleme">
          {[
            { value: "all", label: "Tümü" },
            { value: "cold", label: "Soğuk (<10°)", svg: "/other/cold.svg" },
            { value: "mild", label: "Ilık (10-25°)", svg: "/other/warm.svg" },
            { value: "hot", label: "Sıcak (>25°)", svg: "/other/hot.svg" },
          ].map((f) => (
            <button
              key={f.value}
              className={`filtreleme-butonu ${tempFilter === f.value ? "active" : ""}`}
              onClick={() => setTempFilter(f.value)}
            >
              {f.svg && <img src={f.svg} className="filtreleme-ikonu" />}
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <p className="sonuc-sayisi">{filtered.length} şehir gösteriliyor</p>

      {filtered.length === 0 && !loading ? (
        <div className="sonuc-yok"><p>Sonuç bulunamadı.</p></div>
      ) : (
        <div className="cards-grid">
          {filtered.map((city, index) => (
            <ProductCart key={`${city.id}-${index}`} data={city} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
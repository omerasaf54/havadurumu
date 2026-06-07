import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/home";
import CityList from "./pages/productList";
import CityDetail from "./pages/productDetail";
import Favorites from "./pages/favorites";
import { FavoritesProvider } from "./contexts/favoriteContext";
import "./styles/main.css";

const QuickNav = () => {
  const location = useLocation();
  if (location.pathname === "/cities") return null;
  if (location.pathname.includes("/city/")) return null;
  if (location.pathname === "/favorites") return null;

  const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  }
};

  return (
    <div className="quick-nav">
      <button className="quick-btn" onClick={() => scrollTo("popular")} title="Popüler Şehirler">
        <img src="/other/star.svg" alt="STAR" style={{ width: 22, height: 22 }} />
      </button>
      <button className="quick-btn" onClick={() => scrollTo("regions")} title="Türkiye Bölgeleri">
        <img src="/other/turkiye.svg" alt="TR" style={{ width: 22, height: 22 }} />
      </button>
      <button className="quick-btn" onClick={() => scrollTo("world")} title="Dünya Şehirleri">
        <img src="/other/world.svg" alt="WORLD" style={{ width: 22, height: 22 }} />
      </button>
      <button className="quick-btn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} title="Yukarı Çık">
        <img src="/other/arrow.svg" alt="ARROW" style={{ width: 22, height: 22 }} />
      </button>
    </div>
  );
};

const App = () => {
  return (
    <FavoritesProvider>
      <Router>
        <Navbar />
        <main className="ana-icerik">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cities" element={<CityList />} />
            <Route path="/city/:cityName" element={<CityDetail />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </main>
        <QuickNav />
      </Router>
    </FavoritesProvider>
  );
};

export default App;
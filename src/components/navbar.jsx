import { Link, useLocation } from "react-router-dom";
import { useFavorites } from "../contexts/favoriteContext";

const Navbar = () => {
  const { favorites } = useFavorites();
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <img src="/other/cloud.svg" alt="HavaTakip" className="navbar-icon" />
        <span className="brand-c text">HavaTakip</span>
      </Link>
      <div className="navbar-links">
        <Link to="/" className={`nav-link ${location.pathname === "/" ? "active" : ""}`}>
          Ana Sayfa
        </Link>
        <Link to="/cities" className={`nav-link ${location.pathname === "/cities" ? "active" : ""}`}>
          Şehirler
        </Link>
        <Link to="/favorites" className={`nav-link ${location.pathname === "/favorites" ? "active" : ""}`}>
          Favoriler
          {favorites.length > 0 && (
            <span className="rozet">{favorites.length}</span>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
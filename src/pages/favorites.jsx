import { useFavorites } from "../contexts/favoriteContext";
import ProductCart from "../components/productCart";
import { useNavigate } from "react-router-dom";

const Favorites = () => {
  const { favorites } = useFavorites();
  const navigate = useNavigate();

  return (
    <div className="favorites-page">
      <h1 className="sayfa-basligi">Favori Şehirlerim</h1>
      {favorites.length === 0 ? (
        <div className="bos-favoriler">
          <span className="bos-ikon">♡</span>
          <p>Henüz favori şehir eklemediniz.</p>
          <button className="geri-buton" onClick={() => navigate("/cities")}>
            Şehirlere Göz At
          </button>
        </div>
      ) : (
        <>
          <p className="favori-sayisi">{favorites.length} favori şehir</p>
          <div className="cards-grid">
            {favorites.map((city) => (
              <ProductCart key={city.id} data={city} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Favorites;
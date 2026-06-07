import { createContext, useContext, useState } from "react";

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  const favorilereEkle = (city) => {
    setFavorites((prev) =>
      prev.find((c) => c.name === city.name) ? prev : [...prev, city]
    );
  };

  const favorilerdenCikar = (cityName) => {
    setFavorites((prev) => prev.filter((c) => c.name !== cityName));
  };

  const favoriDurumu = (cityName) =>
    favorites.some((c) => c.name === cityName);

  return (
    <FavoritesContext.Provider
      value={{ favorites, favorilereEkle, favorilerdenCikar, favoriDurumu }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
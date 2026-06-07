const key = "935e4a59d665a7afc5adee16b8e29768";
const url = "https://api.openweathermap.org/data/2.5";

export const getWeatherByCity = async (city) => {
  const response = await fetch(
    `${url}/weather?q=${city}&appid=${key}&units=metric&lang=tr`
  );
  if (!response.ok) {
    if (response.status === 404) throw new Error("Şehir bulunamadı.");
    throw new Error("Hava durumu verisi alınamadı.");
  }
  return response.json();
};

export const getWeatherByCoords = async (lat, lon) => {
  const response = await fetch(
    `${url}/weather?lat=${lat}&lon=${lon}&appid=${key}&units=metric&lang=tr`
  );
  if (!response.ok) throw new Error("Hava durumu verisi alınamadı.");
  return response.json();
};

export const getForecastByCity = async (city) => {
  const response = await fetch(
    `${url}/forecast?q=${city}&appid=${key}&units=metric&lang=tr`
  );
  if (!response.ok) throw new Error("Tahmin verisi alınamadı.");
  return response.json();
};

export const getForecastByCoords = async (lat, lon) => {
  const response = await fetch(
    `${url}/forecast?lat=${lat}&lon=${lon}&appid=${key}&units=metric&lang=tr`
  );
  if (!response.ok) throw new Error("Tahmin verisi alınamadı.");
  return response.json();
};
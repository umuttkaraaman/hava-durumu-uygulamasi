import React from "react";

const WeatherCard = ({ veri }) => {
  const { name, sys, main, weather, wind, clouds, dt } = veri;

  const tarih = new Date(dt * 1000).toLocaleString("tr-TR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="weather-card">
      <h2>{name}, {sys.country}</h2>

      <div className="weather-summary">
        <img
          src={`http://openweathermap.org/img/wn/${weather[0].icon}@2x.png`}
          alt="hava durumu"
          className="weather-icon"
        />
        <h3>{weather[0].description}</h3>
        <p className="temperature">{main.temp}°C</p>
      </div>

      <div className="weather-details">
        <p>Hissedilen: {main.feels_like}°C</p>
        <p>Nem: %{main.humidity}</p>
        <p>Basınç: {main.pressure} hPa</p>
        <p>Rüzgar: {wind.speed} m/s</p>
        <p>Bulutluluk: %{clouds.all}</p>
        <p style={{ fontStyle: "italic", marginTop: "10px" }}>
          Son güncelleme: {tarih}
        </p>
      </div>
    </div>
  );
};

export default WeatherCard;

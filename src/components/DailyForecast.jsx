import React from "react";

const DailyForecast = ({ tahminVerisi }) => {
  // Günleri temsil eden isimler
  const gunler = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];

  // Her gün için sadece 1 tahmin alınır (örneğin öğlen saatlerindeki)
  const gunlukVeriler = tahminVerisi.list.filter((item) => item.dt_txt.includes("12:00:00"));

  return (
    <div className="forecast-container">
      <h2>📆 5 Günlük Hava Tahmini</h2>
      <div className="forecast-cards">
        {gunlukVeriler.map((item, i) => {
          const tarih = new Date(item.dt_txt);
          const gun = gunler[tarih.getDay()];
          const temp = Math.round(item.main.temp);
          const desc = item.weather[0].description;
          const icon = item.weather[0].icon;

          return (
            <div key={i} className="forecast-card">
              <h4>{gun}</h4>
              <img
                src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                alt={desc}
              />
              <p>{temp}°C</p>
              <small>{desc}</small>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DailyForecast;

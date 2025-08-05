import { useEffect, useState } from "react";
import WeatherCard from "./components/WeatherCard";
import ForecastChart from "./components/ForecastChart";
import DailyForecast from "./components/DailyForecast";
import sehirListesi from "./data/sehirler.json";
import "./App.css";

function App() {
  const [sehir, setSehir] = useState("");
  const [hava, setHava] = useState(null);
  const [tahmin, setTahmin] = useState(null);
  const [hata, setHata] = useState("");
  const [yukleniyor, setYukleniyor] = useState(false);
  const [tema, setTema] = useState("dark");
  const [oneriler, setOneriler] = useState([]);

  const API_KEY = "6b10c46f2a7fbb23d1327bf4731677a4";

  useEffect(() => {
    const kayitliTema = localStorage.getItem("tema");
    if (kayitliTema) {
      setTema(kayitliTema);
    }
  }, []);

  useEffect(() => {
    document.body.className = tema === "light" ? "light-mode" : "dark-mode";
    localStorage.setItem("tema", tema);
  }, [tema]);

  const temaDegistir = () => {
    setTema((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    if (!navigator.geolocation) return;

    setYukleniyor(true);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${coords.latitude}&lon=${coords.longitude}&appid=${API_KEY}&lang=tr&units=metric`
          );
          const veri = await res.json();
          if (veri.cod === 200) {
            setHava(veri);
            setSehir(veri.name);
            setHata("");
          }
        } catch (err) {
          setHata("Konumdan veri alınamadı.");
        } finally {
          setYukleniyor(false);
        }
      },
      () => {
        setHata("Konum alınamadı.");
        setYukleniyor(false);
      }
    );
  }, []);

  const havaDurumuGetir = async () => {
    if (!sehir) {
      setHata("Lütfen bir şehir girin");
      setHava(null);
      return;
    }

    setYukleniyor(true);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${sehir}&appid=${API_KEY}&lang=tr&units=metric`
      );
      const veri = await res.json();

      if (veri.cod === 200) {
        setHava(veri);
        setHata("");

        const tahminRes = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${sehir}&appid=${API_KEY}&lang=tr&units=metric`
        );
        const tahminVeri = await tahminRes.json();
        setTahmin(tahminVeri);
      } else {
        setHava(null);
        setTahmin(null);
        setHata("Şehir bulunamadı");
      }
    } catch (err) {
      setHata("Veri çekilirken hata oluştu");
    } finally {
      setYukleniyor(false);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (sehir) {
        havaDurumuGetir();
      }
    }, 300000); // 5 dk

    return () => clearInterval(interval);
  }, [sehir]);

  const handleInputChange = (e) => {
    const girilen = e.target.value;
    setSehir(girilen);

    const filtrelenmis = sehirListesi.filter((s) =>
      s.toLowerCase().startsWith(girilen.toLowerCase())
    );
    setOneriler(filtrelenmis.slice(0, 5));
  };

  const handleOneriSec = (s) => {
    setSehir(s);
    setOneriler([]);
  };

  return (
    <div className="app-container">
      <div className="theme-toggle">
        <button onClick={temaDegistir}>
          {tema === "light" ? "🌙 Karanlık Moda Geç" : "☀️ Aydınlık Moda Geç"}
        </button>
      </div>

      <h1>🌤️ Hava Durumu Uygulaması</h1>

      <div className="input-container">
        <div className="autocomplete-wrapper">
          <input
            type="text"
            placeholder="Şehir giriniz"
            value={sehir}
            onChange={handleInputChange}
          />
          {oneriler.length > 0 && (
            <ul className="autocomplete-list">
              {oneriler.map((s, i) => (
                <li key={i} onClick={() => handleOneriSec(s)}>
                  {s}
                </li>
              ))}
            </ul>
          )}
        </div>
        <button onClick={havaDurumuGetir}>Getir</button>
      </div>

      {yukleniyor && (
        <div className="spinner">
          <div className="loader"></div>
          <p>Yükleniyor...</p>
        </div>
      )}

      {hata && <p style={{ color: "red" }}>{hata}</p>}
      {hava && !yukleniyor && <WeatherCard veri={hava} />}
      {tahmin && !yukleniyor && <ForecastChart tahminVerisi={tahmin} />}
      {tahmin && !yukleniyor && <DailyForecast tahminVerisi={tahmin} />}
    </div>
  );
}

export default App;

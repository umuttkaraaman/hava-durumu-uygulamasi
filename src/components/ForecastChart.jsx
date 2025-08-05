import { Line } from "react-chartjs-2";
import {
  Chart,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";

// Gerekli bileşenleri Chart.js'e kaydet
Chart.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

const ForecastChart = ({ tahminVerisi }) => {
  // İlk 8 veri: 3 saatlik aralıklarla 24 saatlik tahmin
  const saatlikVeri = tahminVerisi.list.slice(0, 8);

  // Saat etiketleri (ör: 12:00, 15:00 ...)
  const labels = saatlikVeri.map((item) =>
    new Date(item.dt * 1000).toLocaleTimeString("tr-TR", {
      hour: "2-digit",
      minute: "2-digit",
    })
  );

  // Grafik verisi
  const data = {
    labels,
    datasets: [
      {
        label: "Sıcaklık (°C)",
        data: saatlikVeri.map((item) => item.main.temp),
        borderColor: "#007bff",
        backgroundColor: "rgba(0, 123, 255, 0.2)",
        tension: 0.4,
        fill: true,
        pointRadius: 5,
        pointBackgroundColor: "#007bff"
      },
    ],
  };

  // Grafik ayarları
  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        labels: {
          color: "#333", // Açık tema için okunabilirlik
        },
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: function (value) {
            return `${value}°C`;
          },
          color: "#555",
        },
      },
      x: {
        ticks: {
          color: "#555",
        },
      },
    },
  };

  return (
    <div className="chart-container">
      <Line data={data} options={options} />
    </div>
  );
};

export default ForecastChart;

import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend);

const ChartComponent = ({ hourlyData }) => {
  if (!hourlyData || hourlyData.length === 0) return null;

  const saatler = hourlyData.map((item) => {
    const date = new Date(item.dt * 1000);
    return `${date.getHours()}:00`;
  });

  const sicakliklar = hourlyData.map((item) => item.main.temp);

  const data = {
    labels: saatler,
    datasets: [
      {
        label: "Sıcaklık (°C)",
        data: sicakliklar,
        borderColor: "#007bff",
        backgroundColor: "rgba(0, 123, 255, 0.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#fff",
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#fff",
        },
      },
      y: {
        ticks: {
          color: "#fff",
        },
      },
    },
  };

  return (
    <div style={{ width: "100%", maxWidth: "600px", marginTop: "20px" }}>
      <Line data={data} options={options} />
    </div>
  );
};

export default ChartComponent;

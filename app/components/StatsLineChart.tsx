"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const data = {
  labels: ["2019", "2020", "2021", "2022", "2023"],
  datasets: [
    {
      label: "Yearly Cases",
      data: [400, 500, 650, 800, 1000],
      borderColor: "#dc2626",
      backgroundColor: "#fde68a",
    },
  ],
};

export default function StatsLineChart() {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">
        Yearly Increase in Cases (Line Graph)
      </h3>
      <Line data={data} />
    </div>
  );
}

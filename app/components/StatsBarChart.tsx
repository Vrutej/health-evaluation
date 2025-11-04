"use client";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const data = {
  labels: ["18-25", "26-35", "36-45"],
  datasets: [
    {
      label: "Risk Level",
      data: [10, 30, 50],
      backgroundColor: ["#34d399", "#fbbf24", "#f87171"],
    },
  ],
};

export default function StatsBarChart() {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">
        Age Group vs Risk Level (Bar Graph)
      </h3>
      <Bar data={data} />
    </div>
  );
}

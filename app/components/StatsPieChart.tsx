"use client";

import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

const data = {
  labels: ["Stress", "Smoking", "Junk Food", "Lack of Exercise", "Genetics"],
  datasets: [
    {
      label: "Causes",
      data: [35, 25, 20, 15, 5],
      backgroundColor: ["#f87171", "#c026d3", "#fbbf24", "#34d399", "#60a5fa"],
    },
  ],
};

export default function StatsPieChart() {
  return (
    <div className="h-156">
      <h3 className="text-lg font-semibold mb-2">
        Causes of Heart Attack (Pie Chart)
      </h3>
      <Pie width={20} height={20} data={data} />
    </div>
  );
}

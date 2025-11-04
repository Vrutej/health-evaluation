import StatsPieChart from "../components/StatsPieChart";
import StatsBarChart from "../components/StatsBarChart";
import StatsLineChart from "../components/StatsLineChart";

export default function Dashboard() {
  return (
    <main className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold text-red-700 mb-4">
        Heart Attack Trends Dashboard
      </h2>
      <div className="mb-10">
        <StatsPieChart />
      </div>
      <div className="mb-10">
        <StatsBarChart />
      </div>
      <div>
        <StatsLineChart />
      </div>
    </main>
  );
}

import { AlertTriangle, Database, Factory, Radar } from "lucide-react";
import { useEffect, useState } from "react";
import { fetchStats, fetchVendorStats } from "../api/vulnerabilities";
import RansomwarePieChart from "../components/dashboard/RansomwarePieChart";
import SeverityByVendorChart from "../components/dashboard/SeverityByVendorChart";
import StatsCard from "../components/dashboard/StatsCard";
import TopVendorsChart from "../components/dashboard/TopVendorsChart";
import VulnerabilitiesByMonthChart from "../components/dashboard/VulnerabilitiesByMonthChart";
import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [vendorStats, setVendorStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const [statsResult, vendorResult] = await Promise.all([fetchStats(), fetchVendorStats()]);
        if (ignore) return;
        setStats(statsResult);
        setVendorStats(vendorResult);
      } catch (err) {
        if (!ignore) setError(err.response?.data?.message || err.message || "Unable to load dashboard data.");
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    load();
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <>
      <Sidebar />
      <Header title="Dashboard" />
      <main className="cyber-grid min-h-[calc(100vh-5rem)] px-4 py-6 sm:px-6 lg:ml-64 lg:px-8">
        {error && <div className="mb-5 rounded-lg border border-red-400/30 bg-red-500/10 p-4 text-red-100">{error}</div>}

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="glass h-36 animate-pulse rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="space-y-5">
            <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <StatsCard title="Total CVEs" value={stats?.totalCount} subtitle="Cataloged exploited vulnerabilities" icon={Database} color="cyan" />
              <StatsCard title="Ransomware Related" value={stats?.ransomwareCount} subtitle="Known campaign usage" icon={AlertTriangle} color="red" />
              <StatsCard title="Vendors Affected" value={stats?.vendorCount} subtitle="Distinct vendor projects" icon={Factory} color="indigo" />
              <StatsCard title="Recently Added" value={stats?.recentlyAddedCount} subtitle="Added in the last 30 days" icon={Radar} color="emerald" />
            </section>

            <section className="grid gap-5 xl:grid-cols-3">
              <div className="xl:col-span-2">
                <VulnerabilitiesByMonthChart data={stats?.byMonth || []} />
              </div>
              <RansomwarePieChart data={stats?.ransomwareVsNot || []} />
            </section>

            <section className="grid gap-5 xl:grid-cols-2">
              <TopVendorsChart data={stats?.topVendors || []} />
              <SeverityByVendorChart data={vendorStats} />
            </section>
          </div>
        )}
      </main>
    </>
  );
};

export default Dashboard;

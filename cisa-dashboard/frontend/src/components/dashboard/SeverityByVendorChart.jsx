import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const SeverityByVendorChart = ({ data = [] }) => (
  <div className="glass rounded-lg p-5">
    <h2 className="mb-4 text-lg font-bold text-white">Ransomware Exposure by Vendor</h2>
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data.slice(0, 10)} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis dataKey="vendor" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} interval={0} angle={-20} textAnchor="end" height={70} />
          <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8 }} />
          <Legend wrapperStyle={{ color: "#cbd5e1" }} />
          <Bar dataKey="ransomware" name="Known" stackId="a" fill="#f87171" radius={[0, 0, 0, 0]} />
          <Bar dataKey="unknown" name="Unknown" stackId="a" fill="#818cf8" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default SeverityByVendorChart;

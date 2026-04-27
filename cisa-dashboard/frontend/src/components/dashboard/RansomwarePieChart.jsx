import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const colors = {
  Known: "#f87171",
  Unknown: "#64748b"
};

const RansomwarePieChart = ({ data = [] }) => {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="glass rounded-lg p-5">
      <h2 className="mb-4 text-lg font-bold text-white">Ransomware Campaign Usage</h2>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="count" nameKey="name" cx="50%" cy="50%" innerRadius={65} outerRadius={100} paddingAngle={4}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={colors[entry.name] || "#64748b"} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8 }} />
            <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" fill="#f8fafc" fontSize="24" fontWeight="800">
              {total.toLocaleString()}
            </text>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        {data.map((item) => (
          <span key={item.name} className="flex items-center gap-2 text-sm text-slate-300">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: colors[item.name] || "#64748b" }} />
            {item.name}: {item.count.toLocaleString()}
          </span>
        ))}
      </div>
    </div>
  );
};

export default RansomwarePieChart;

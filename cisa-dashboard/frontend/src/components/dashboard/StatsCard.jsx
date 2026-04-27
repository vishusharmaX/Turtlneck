const colorClasses = {
  cyan: "text-cyan-300 bg-cyan-400/10 border-cyan-300/30",
  indigo: "text-indigo-300 bg-indigo-400/10 border-indigo-300/30",
  red: "text-red-300 bg-red-400/10 border-red-300/30",
  amber: "text-amber-300 bg-amber-400/10 border-amber-300/30",
  emerald: "text-emerald-300 bg-emerald-400/10 border-emerald-300/30"
};

const StatsCard = ({ title, value, subtitle, icon: Icon, trend, color = "cyan" }) => {
  const tone = colorClasses[color] || colorClasses.cyan;

  return (
    <div className="glass group rounded-lg p-5 transition duration-300 hover:border-cyan-300/40 hover:shadow-glow">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-400">{title}</p>
          <p className="mt-3 text-3xl font-extrabold text-white">{Number(value || 0).toLocaleString()}</p>
        </div>
        {Icon && (
          <div className={`rounded-lg border p-3 ${tone}`}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 text-sm">
        <span className="text-slate-500">{subtitle}</span>
        {trend && (
          <span className={trend.startsWith("-") ? "font-semibold text-red-300" : "font-semibold text-emerald-300"}>
            {trend.startsWith("-") ? "↓" : "↑"} {trend.replace("-", "")}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatsCard;

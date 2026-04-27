import { Settings } from "lucide-react";

const Header = ({ title }) => {
  const today = new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date());

  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-white/10 bg-white/5 px-4 backdrop-blur-md sm:px-6 lg:ml-64 lg:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">CISA KEV</p>
        <h1 className="text-2xl font-bold text-white">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300 sm:inline-flex">
          Last Updated {today}
        </span>
        <button className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-300/50 hover:text-cyan-200">
          <Settings className="h-4 w-4" />
        </button>
        <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 text-sm font-bold text-slate-950">
          AD
        </div>
      </div>
    </header>
  );
};

export default Header;

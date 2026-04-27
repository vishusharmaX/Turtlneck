import { BarChart3, LayoutDashboard, Shield, ShieldAlert } from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/vulnerabilities", label: "Vulnerabilities", icon: ShieldAlert },
  { to: "/vulnerabilities", label: "Analytics", icon: BarChart3 }
];

const Sidebar = () => (
  <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-white/10 bg-slate-950/90 backdrop-blur-xl lg:block">
    <div className="flex h-full flex-col">
      <div className="flex h-20 items-center gap-3 px-6">
        <div className="grid h-10 w-10 place-items-center rounded-lg border border-cyan-400/40 bg-cyan-400/10 shadow-glow">
          <Shield className="h-5 w-5 text-cyan-300" />
        </div>
        <div>
          <p className="text-lg font-bold text-cyan-300">KEV Dashboard</p>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Threat Intel</p>
        </div>
      </div>

      <nav className="mt-4 space-y-1 px-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={`${item.label}-${item.to}`}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                [
                  "flex items-center gap-3 rounded-md border-l-2 px-4 py-3 text-sm font-semibold transition",
                  isActive
                    ? "border-cyan-300 bg-cyan-400/10 text-cyan-200 shadow-[inset_0_0_18px_rgba(6,182,212,0.08)]"
                    : "border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-100"
                ].join(" ")
              }
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-white/10 p-5 text-xs text-slate-500">
        <p className="font-semibold text-slate-400">CISA KEV Catalog</p>
        <p>Operational vulnerability intelligence</p>
      </div>
    </div>
  </aside>
);

export default Sidebar;

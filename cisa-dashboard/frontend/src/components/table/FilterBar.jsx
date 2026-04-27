import { Search, X } from "lucide-react";

const inputClass =
  "h-10 rounded-md border border-white/10 bg-white/5 px-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/70 focus:shadow-[0_0_0_3px_rgba(6,182,212,0.14)]";

const FilterBar = ({ filters, setFilter, clearFilters }) => (
  <div className="glass rounded-lg p-4">
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[1.4fr_1fr_1fr_0.8fr_0.9fr_0.9fr_auto]">
      <label className="relative">
        <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
        <input
          className={`${inputClass} w-full pl-9`}
          value={filters.search}
          onChange={(event) => setFilter("search", event.target.value)}
          placeholder="Search CVE or name"
        />
      </label>
      <input className={inputClass} value={filters.vendor} onChange={(event) => setFilter("vendor", event.target.value)} placeholder="Vendor" />
      <input className={inputClass} value={filters.product} onChange={(event) => setFilter("product", event.target.value)} placeholder="Product" />
      <select className={inputClass} value={filters.ransomware} onChange={(event) => setFilter("ransomware", event.target.value)}>
        <option value="">All</option>
        <option value="Known">Known</option>
        <option value="Unknown">Unknown</option>
      </select>
      <input className={inputClass} type="date" value={filters.startDate} onChange={(event) => setFilter("startDate", event.target.value)} />
      <input className={inputClass} type="date" value={filters.endDate} onChange={(event) => setFilter("endDate", event.target.value)} />
      <button
        type="button"
        onClick={clearFilters}
        className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-white/10 bg-white/5 px-4 text-sm font-semibold text-slate-300 transition hover:border-cyan-300/50 hover:text-cyan-200"
      >
        <X className="h-4 w-4" />
        Clear
      </button>
    </div>
  </div>
);

export default FilterBar;

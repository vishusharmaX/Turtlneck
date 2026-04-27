import { ChevronLeft, ChevronRight } from "lucide-react";

const buildPages = (page, totalPages) => {
  const pages = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);

  if (start > 1) {
    pages.push(1);
    if (start > 2) pages.push("start-ellipsis");
  }

  for (let current = start; current <= end; current += 1) {
    pages.push(current);
  }

  if (end < totalPages) {
    if (end < totalPages - 1) pages.push("end-ellipsis");
    pages.push(totalPages);
  }

  return pages;
};

const Pagination = ({ page, totalPages, onPageChange }) => {
  const pages = buildPages(Number(page), Number(totalPages));
  const buttonBase = "grid h-9 min-w-9 place-items-center rounded-md border px-3 text-sm font-semibold transition";

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <button
        className={`${buttonBase} border-white/10 bg-white/5 text-slate-300 disabled:cursor-not-allowed disabled:opacity-40`}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      {pages.map((item) =>
        typeof item === "string" ? (
          <span key={item} className="px-2 text-slate-500">
            ...
          </span>
        ) : (
          <button
            key={item}
            className={
              item === page
                ? `${buttonBase} border-cyan-300 bg-cyan-400 text-slate-950`
                : `${buttonBase} border-white/10 bg-white/5 text-slate-300 hover:border-cyan-300/50 hover:text-cyan-200`
            }
            onClick={() => onPageChange(item)}
          >
            {item}
          </button>
        )
      )}
      <button
        className={`${buttonBase} border-white/10 bg-white/5 text-slate-300 disabled:cursor-not-allowed disabled:opacity-40`}
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
};

export default Pagination;

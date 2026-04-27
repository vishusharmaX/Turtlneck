import FilterBar from "../components/table/FilterBar";
import Pagination from "../components/table/Pagination";
import VulnerabilityTable from "../components/table/VulnerabilityTable";
import { useVulnerabilities } from "../hooks/useVulnerabilities";
import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";

const Vulnerabilities = () => {
  const { filters, data, total, totalPages, loading, error, setFilter, clearFilters } = useVulnerabilities();

  return (
    <>
      <Sidebar />
      <Header title="Vulnerabilities" />
      <main className="cyber-grid min-h-[calc(100vh-5rem)] space-y-5 px-4 py-6 sm:px-6 lg:ml-64 lg:px-8">
        <FilterBar filters={filters} setFilter={setFilter} clearFilters={clearFilters} />
        <VulnerabilityTable
          data={data}
          loading={loading}
          error={error}
          total={total}
          page={Number(filters.page)}
          limit={Number(filters.limit)}
        />
        <Pagination page={Number(filters.page)} totalPages={totalPages} onPageChange={(page) => setFilter("page", page)} />
      </main>
    </>
  );
};

export default Vulnerabilities;

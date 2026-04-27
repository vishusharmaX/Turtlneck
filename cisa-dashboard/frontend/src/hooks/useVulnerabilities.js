import { useEffect, useMemo, useState } from "react";
import { fetchVulnerabilities } from "../api/vulnerabilities";

const initialFilters = {
  page: 1,
  limit: 20,
  vendor: "",
  product: "",
  ransomware: "",
  startDate: "",
  endDate: "",
  search: ""
};

export const useVulnerabilities = () => {
  const [filters, setFilters] = useState(initialFilters);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(filters.search), 300);
    return () => window.clearTimeout(timer);
  }, [filters.search]);

  const requestParams = useMemo(
    () => ({
      ...filters,
      search: debouncedSearch
    }),
    [filters, debouncedSearch]
  );

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const result = await fetchVulnerabilities(requestParams);
        if (ignore) return;
        setData(result.data || []);
        setTotal(result.total || 0);
        setTotalPages(result.totalPages || 1);
      } catch (err) {
        if (!ignore) setError(err.response?.data?.message || err.message || "Unable to load vulnerabilities.");
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    load();
    return () => {
      ignore = true;
    };
  }, [requestParams]);

  const setFilter = (key, value) => {
    setFilters((current) => ({
      ...current,
      [key]: value,
      page: key === "page" ? value : 1
    }));
  };

  const clearFilters = () => setFilters(initialFilters);

  return {
    filters,
    data,
    total,
    totalPages,
    loading,
    error,
    setFilter,
    clearFilters
  };
};

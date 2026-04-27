import axios from "axios";
import { demoVulnerabilities, isEmptyStats } from "./demoData";

const api = axios.create({
  baseURL: "/api",
  timeout: 15000
});

const normalize = (value) => String(value || "").toLowerCase();

const applyDemoFilters = (params = {}) => {
  const search = normalize(params.search);
  const vendor = normalize(params.vendor);
  const product = normalize(params.product);
  const ransomware = params.ransomware;
  const startDate = params.startDate ? new Date(params.startDate) : null;
  const endDate = params.endDate ? new Date(params.endDate) : null;
  if (endDate) endDate.setHours(23, 59, 59, 999);

  return demoVulnerabilities
    .filter((item) => {
      const haystack = normalize(`${item.cveID} ${item.vulnerabilityName} ${item.shortDescription}`);
      const dateAdded = new Date(item.dateAdded);

      return (
        (!search || haystack.includes(search)) &&
        (!vendor || normalize(item.vendorProject).includes(vendor)) &&
        (!product || normalize(item.product).includes(product)) &&
        (!ransomware || item.knownRansomwareCampaignUse === ransomware) &&
        (!startDate || dateAdded >= startDate) &&
        (!endDate || dateAdded <= endDate)
      );
    })
    .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
};

const buildDemoVulnerabilityResponse = (params = {}) => {
  const page = Math.max(Number(params.page) || 1, 1);
  const limit = Math.min(Math.max(Number(params.limit) || 20, 1), 100);
  const filtered = applyDemoFilters(params);
  const start = (page - 1) * limit;

  return {
    data: filtered.slice(start, start + limit),
    total: filtered.length,
    page,
    totalPages: Math.max(Math.ceil(filtered.length / limit), 1),
    demo: true
  };
};

const buildDemoStats = () => {
  const totalCount = demoVulnerabilities.length;
  const ransomwareCount = demoVulnerabilities.filter((item) => item.knownRansomwareCampaignUse === "Known").length;
  const vendorCount = new Set(demoVulnerabilities.map((item) => item.vendorProject)).size;
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const recentlyAddedCount = demoVulnerabilities.filter((item) => new Date(item.dateAdded) >= thirtyDaysAgo).length;

  const vendorMap = new Map();
  const monthMap = new Map();
  const ransomwareMap = new Map([
    ["Known", 0],
    ["Unknown", 0]
  ]);

  demoVulnerabilities.forEach((item) => {
    vendorMap.set(item.vendorProject, (vendorMap.get(item.vendorProject) || 0) + 1);
    ransomwareMap.set(item.knownRansomwareCampaignUse, (ransomwareMap.get(item.knownRansomwareCampaignUse) || 0) + 1);

    const date = new Date(item.dateAdded);
    const label = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    monthMap.set(label, {
      year: date.getFullYear(),
      month: date.getMonth() + 1,
      label,
      count: (monthMap.get(label)?.count || 0) + 1
    });
  });

  return {
    totalCount,
    ransomwareCount,
    vendorCount,
    recentlyAddedCount,
    topVendors: Array.from(vendorMap, ([vendor, count]) => ({ vendor, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10),
    byMonth: Array.from(monthMap.values()).sort((a, b) => a.label.localeCompare(b.label)),
    ransomwareVsNot: Array.from(ransomwareMap, ([name, count]) => ({ name, count })),
    recentlyAdded: [...demoVulnerabilities].sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded)).slice(0, 5),
    demo: true
  };
};

const buildDemoVendorStats = () => {
  const map = new Map();

  demoVulnerabilities.forEach((item) => {
    const current = map.get(item.vendorProject) || { vendor: item.vendorProject, total: 0, ransomware: 0, unknown: 0 };
    current.total += 1;
    if (item.knownRansomwareCampaignUse === "Known") current.ransomware += 1;
    else current.unknown += 1;
    map.set(item.vendorProject, current);
  });

  return Array.from(map.values())
    .map((item) => ({
      ...item,
      ransomwareRate: item.total ? Number(((item.ransomware / item.total) * 100).toFixed(2)) : 0
    }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 15);
};

const buildDemoCweStats = () => {
  const map = new Map();
  demoVulnerabilities.forEach((item) => {
    item.cwes.forEach((cwe) => map.set(cwe, (map.get(cwe) || 0) + 1));
  });
  return Array.from(map, ([cwe, count]) => ({ cwe, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
};

export const fetchVulnerabilities = async (params) => {
  try {
    const { data } = await api.get("/vulnerabilities", { params });
    return Number(data?.total || 0) === 0 ? buildDemoVulnerabilityResponse(params) : data;
  } catch {
    return buildDemoVulnerabilityResponse(params);
  }
};

export const fetchStats = async () => {
  try {
    const { data } = await api.get("/vulnerabilities/stats");
    return isEmptyStats(data) ? buildDemoStats() : data;
  } catch {
    return buildDemoStats();
  }
};

export const fetchVendorStats = async () => {
  try {
    const { data } = await api.get("/vulnerabilities/vendors");
    return Array.isArray(data) && data.length > 0 ? data : buildDemoVendorStats();
  } catch {
    return buildDemoVendorStats();
  }
};

export const fetchCweStats = async () => {
  try {
    const { data } = await api.get("/vulnerabilities/cwes");
    return Array.isArray(data) && data.length > 0 ? data : buildDemoCweStats();
  } catch {
    return buildDemoCweStats();
  }
};

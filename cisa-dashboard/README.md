# CISA KEV Dashboard

A full-stack MERN dashboard for exploring the CISA Known Exploited Vulnerabilities catalog with searchable tables, operational stats, and dark cyber-themed analytics.

## Setup Instructions

### Prerequisites

- Node.js 18+
- MongoDB running locally

### 1. Clone & Install

```bash
# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
```

### 2. Download the Dataset

```bash
cd backend
mkdir -p data
curl -o data/known_exploited_vulnerabilities.json \
  https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json
```

### 3. Configure Environment

```bash
cd backend
cp .env.example .env
# Edit .env - set MONGODB_URI if not default
```

### 4. Ingest Data into MongoDB

```bash
cd backend
npm run ingest
```

### 5. Start the Application

```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

Open http://localhost:5173

## Schema Design

Each vulnerability document stores the CISA KEV fields directly: `cveID`, `vendorProject`, `product`, `vulnerabilityName`, `dateAdded`, `dueDate`, `shortDescription`, `requiredAction`, `knownRansomwareCampaignUse`, `notes`, and `cwes`.

Dates are stored as MongoDB `Date` values so filtering, sorting, and time-based aggregations are efficient and correct. `cwes` is an array because a vulnerability can map to multiple weakness categories. The `cveID` field is unique and indexed to prevent duplicate catalog entries. Vendor, product, date, and ransomware indexes support common dashboard filters. Compound indexes speed vendor and ransomware views ordered by recency. A text index across CVE ID, vulnerability name, and description powers broad search.

## API Reference

### `GET /api/vulnerabilities`

Returns paginated vulnerabilities.

Example:

```http
GET /api/vulnerabilities?page=1&limit=20&vendor=Microsoft&ransomware=Known&search=Exchange
```

Response:

```json
{
  "data": [
    {
      "_id": "665000000000000000000000",
      "cveID": "CVE-2021-26855",
      "vendorProject": "Microsoft",
      "product": "Exchange Server",
      "vulnerabilityName": "Microsoft Exchange Server Remote Code Execution Vulnerability",
      "dateAdded": "2021-11-03T00:00:00.000Z",
      "dueDate": "2021-11-17T00:00:00.000Z",
      "knownRansomwareCampaignUse": "Known"
    }
  ],
  "total": 1,
  "page": 1,
  "totalPages": 1
}
```

### `GET /api/vulnerabilities/stats`

Returns dashboard summary metrics.

```json
{
  "totalCount": 1200,
  "ransomwareCount": 180,
  "vendorCount": 340,
  "recentlyAddedCount": 20,
  "topVendors": [{ "vendor": "Microsoft", "count": 100 }],
  "byMonth": [{ "year": 2025, "month": 1, "label": "2025-01", "count": 24 }],
  "ransomwareVsNot": [{ "name": "Known", "count": 180 }],
  "recentlyAdded": []
}
```

### `GET /api/vulnerabilities/vendors`

Returns vendor breakdowns with ransomware rates.

```json
[
  {
    "vendor": "Microsoft",
    "total": 100,
    "ransomware": 18,
    "unknown": 82,
    "ransomwareRate": 18
  }
]
```

### `GET /api/vulnerabilities/cwes`

Returns the top CWE values.

```json
[
  {
    "cwe": "CWE-79",
    "count": 44
  }
]
```

## Architecture Decisions

The backend keeps query logic in a service layer so controllers stay thin and route behavior remains easy to test. Dashboard aggregations run in parallel with `Promise.all` because they are independent reads and should not block each other. `helmet` adds security-focused HTTP headers, while rate limiting protects the API from accidental or abusive request bursts. The frontend uses a dedicated API module and hook so pages stay focused on rendering and interaction.

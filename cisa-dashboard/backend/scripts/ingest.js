// Place the downloaded JSON in backend/data/known_exploited_vulnerabilities.json before running.
require("dotenv").config();

const fs = require("fs/promises");
const path = require("path");
const mongoose = require("mongoose");
const Vulnerability = require("../models/Vulnerability");

const DATA_FILE = path.join(__dirname, "..", "data", "known_exploited_vulnerabilities.json");

const parseDate = (value) => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const normalizeRansomwareUse = (value) => (value === "Known" ? "Known" : "Unknown");

const mapVulnerability = (item) => ({
  cveID: String(item.cveID || "").trim(),
  vendorProject: String(item.vendorProject || "Unknown Vendor").trim(),
  product: String(item.product || "Unknown Product").trim(),
  vulnerabilityName: String(item.vulnerabilityName || item.cveID || "Unnamed Vulnerability").trim(),
  dateAdded: parseDate(item.dateAdded),
  dueDate: parseDate(item.dueDate),
  shortDescription: item.shortDescription || "",
  requiredAction: item.requiredAction || "",
  knownRansomwareCampaignUse: normalizeRansomwareUse(item.knownRansomwareCampaignUse),
  notes: item.notes || "",
  cwes: Array.isArray(item.cwes) ? item.cwes.filter(Boolean).map(String) : []
});

const ingest = async () => {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error("MONGODB_URI is not defined. Copy .env.example to .env and configure it.");
  }

  console.log(`Reading dataset from ${DATA_FILE}`);
  const raw = await fs.readFile(DATA_FILE, "utf8");
  const payload = JSON.parse(raw);
  const vulnerabilities = Array.isArray(payload.vulnerabilities) ? payload.vulnerabilities : [];

  console.log(`Connecting to MongoDB at ${mongoUri}`);
  await mongoose.connect(mongoUri);

  console.log("Dropping existing vulnerabilities collection, if it exists...");
  try {
    await Vulnerability.collection.drop();
    console.log("Existing vulnerabilities collection dropped.");
  } catch (error) {
    if (error.codeName === "NamespaceNotFound" || error.code === 26) {
      console.log("No existing vulnerabilities collection found.");
    } else {
      throw error;
    }
  }

  await Vulnerability.createCollection();
  await Vulnerability.syncIndexes();

  let inserted = 0;
  let skipped = 0;
  let errors = 0;
  const batchSize = 500;

  for (let index = 0; index < vulnerabilities.length; index += batchSize) {
    const batch = vulnerabilities
      .slice(index, index + batchSize)
      .map(mapVulnerability)
      .filter((item) => {
        if (!item.cveID) {
          skipped += 1;
          return false;
        }
        return true;
      });

    try {
      const docs = await Vulnerability.insertMany(batch, { ordered: false });
      inserted += docs.length;
      skipped += batch.length - docs.length;
    } catch (error) {
      if (error.writeErrors) {
        inserted += error.insertedDocs ? error.insertedDocs.length : 0;
        skipped += error.writeErrors.filter((writeError) => writeError.code === 11000).length;
        errors += error.writeErrors.filter((writeError) => writeError.code !== 11000).length;
      } else {
        errors += batch.length;
        console.error(`Batch failed at record ${index + 1}:`, error.message);
      }
    }

    console.log(`Processed ${Math.min(index + batchSize, vulnerabilities.length)} / ${vulnerabilities.length} records`);
  }

  console.log("Ingestion complete");
  console.log(`Inserted: ${inserted}`);
  console.log(`Skipped: ${skipped}`);
  console.log(`Errors: ${errors}`);
};

ingest()
  .catch((error) => {
    console.error("Ingestion failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.connection.close();
    console.log("MongoDB connection closed");
  });

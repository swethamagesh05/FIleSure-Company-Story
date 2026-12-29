import { readFile } from "node:fs/promises";
import { normalizeDataset } from "../src/utils/normalizeData.js";
import { validateDataset } from "../src/utils/validateData.js";
import { detectAnomalies } from "../src/utils/detectAnomalies.js";
import { calculateFinancialMetrics } from "../src/utils/financialCalculations.js";

const raw = JSON.parse(await readFile(new URL("../public/data/filings.json", import.meta.url), "utf8"));
const dataset = normalizeDataset(raw);
dataset.financials = calculateFinancialMetrics(dataset.financials);
const issues = validateDataset(dataset);
const anomalies = detectAnomalies(dataset);
const assert = (condition, message) => { if (!condition) throw new Error(`Data check failed: ${message}`); };

assert(dataset.filings.length === 19, "expected 19 source filing records");
assert(dataset.uniqueFilings.length === 18, "expected 18 unique filing records");
assert(dataset.duplicateCount === 1, "expected exactly one duplicate filing");
assert(dataset.filings.filter((item) => item._isDuplicate)[0]?.id === "S1081", "S1081 should be flagged as duplicate");
assert(dataset.financials.length === 8, "expected eight unique accounts periods");
assert(dataset.financials.find((item) => item.financial_year === "2021-22")?.id === "S1171", "revised filing S1171 should be selected");
assert(dataset.financials.find((item) => item.financial_year === "2021-22")?._revenueInr === 41290000, "lakhs should be converted to INR");
assert(issues.length === 0, "the supplied records should have no structural validation errors");
assert(anomalies.some((item) => item.id === "missing-2020"), "missing FY 2020-21 should be detected");
assert(anomalies.some((item) => item.id === "loan-chronology"), "loan chronology conflict should be detected");
console.log("FileSure data checks passed.");
console.log(`Source records: ${dataset.filings.length}; unique: ${dataset.uniqueFilings.length}; duplicates: ${dataset.duplicateCount}`);
console.log(`Financial periods: ${dataset.financials.length}; validation issues: ${issues.length}; anomaly flags: ${anomalies.length}`);


import { useEffect, useState } from "react";

import { normalizeDataset } from "../utils/normalizeData";
import { validateDataset } from "../utils/validateData";
import { detectAnomalies } from "../utils/detectAnomalies";
import { calculateFinancialMetrics } from "../utils/financialCalculations";

export function useCompanyData() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [issues, setIssues] = useState([]);
  const [anomalies, setAnomalies] = useState([]);

  useEffect(() => {
    async function loadData() {
      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}data/filings.json`
        );

        if (!response.ok) {
          throw new Error("Unable to load filings.json");
        }

        const raw = await response.json();

        const normalized = normalizeDataset(raw);

        const validationIssues =
          validateDataset(normalized);

        const detectedAnomalies =
          detectAnomalies(normalized);

        normalized.financials =
          calculateFinancialMetrics(normalized.financials);

        setData(normalized);
        setIssues(validationIssues);
        setAnomalies(detectedAnomalies);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  return {
    loading,
    error,
    data,
    issues,
    anomalies,
  };
}

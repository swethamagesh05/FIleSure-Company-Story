export function detectAnomalies(dataset) {
  const anomalies = [];
  dataset.filings.filter((item) => item._isDuplicate).forEach((item) => anomalies.push({
    id: `duplicate-${item.id}-${item._index}`, severity: "warning", category: "Duplicate filing",
    title: `Duplicate filing ${item.id}`, detail: "This record matches an earlier filing after normalising its date format. It remains visible in history but is excluded from financial calculations.",
  }));
  dataset.financials.filter((item) => item._isRevised).forEach((item) => anomalies.push({
    id: `revised-${item.id}`, severity: "info", category: "Revised accounts",
    title: `Revised accounts for FY ${item.financial_year}`, detail: `Filing ${item.id} is selected as the primary accounts record for this financial year.`,
  }));
  const years = dataset.financials.map((item) => Number(item.financial_year.slice(0, 4))).filter(Number.isFinite);
  for (let i = 1; i < years.length; i += 1) {
    for (let year = years[i - 1] + 1; year < years[i]; year += 1) anomalies.push({
      id: `missing-${year}`, severity: "warning", category: "Missing financial year",
      title: `No accounts filing found for FY ${year}-${String(year + 1).slice(-2)}`,
      detail: "The dataset has no accounts record for this period. The dashboard does not treat missing financial data as zero.",
    });
  }
  const registered = dataset.filings.find((item) => item.form === "Loan registered");
  const repaid = dataset.filings.find((item) => item.form === "Loan repaid");
  if (registered && repaid && registered._date && repaid._date && repaid._date < registered._date && repaid.lender === registered.lender && repaid.amount_inr === registered.amount_inr) {
    anomalies.push({ id: "loan-chronology", severity: "warning", category: "Chronology conflict", title: "Loan repayment predates registration", detail: `The repayment (${repaid.id}, ${repaid._date}) is earlier than the registration (${registered.id}, ${registered._date}) for the same lender and amount. Verify the source records.` });
  }
  for (let i = 1; i < dataset.financials.length; i += 1) {
    const previous = dataset.financials[i - 1];
    const current = dataset.financials[i];
    if (previous._revenueInr === 0) continue;
    const change = ((current._revenueInr - previous._revenueInr) / Math.abs(previous._revenueInr)) * 100;
    if (Math.abs(change) >= 50) anomalies.push({
      id: `revenue-${current.financial_year}`, severity: "warning", category: "Revenue movement",
      title: `Revenue ${change < 0 ? "decreased" : "increased"} by ${Math.abs(change).toFixed(1)}%`,
      detail: `Revenue moved from ${previous.financial_year} to ${current.financial_year}. This is a signal for review, not proof of an error.`,
    });
  }
  return anomalies;
}

export function validateDataset(dataset) {
  const issues = [];
  dataset.filings.forEach((filing) => {
    if (!filing.id) issues.push({ id: `missing-id-${filing._index}`, severity: "warning", title: "Missing filing ID", detail: "A filing record has no ID." });
    if (!filing._date) issues.push({ id: `invalid-date-${filing._index}`, severity: "warning", title: "Invalid filing date", detail: `Filing ${filing.id || filing._index} has an invalid date.` });
    if (filing.form === "Accounts") {
      if (!filing.financial_year) issues.push({ id: `missing-year-${filing._index}`, severity: "warning", title: "Missing financial year", detail: `Accounts filing ${filing.id} has no financial year.` });
      if (filing._revenueInr === null || filing._profitInr === null) issues.push({ id: `invalid-financials-${filing._index}`, severity: "critical", title: "Invalid financial information", detail: `Filing ${filing.id} has an unsupported unit or invalid revenue/profit value.` });
    }
  });
  return issues;
}

const UNIT_MULTIPLIERS = { rupees: 1, lakhs: 100000, crores: 10000000 };

export function parseDate(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  const input = value.trim();
  let match = input.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) {
    const dmy = input.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (dmy) match = [dmy[0], dmy[3], dmy[2], dmy[1]];
  }
  if (!match) return null;
  const [, year, month, day] = match;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  return date.getUTCFullYear() === Number(year) && date.getUTCMonth() === Number(month) - 1 && date.getUTCDate() === Number(day)
    ? `${year}-${month}-${day}` : null;
}

export function toRupees(value, unit) {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  const multiplier = UNIT_MULTIPLIERS[String(unit || "").trim().toLowerCase()];
  return multiplier ? value * multiplier : null;
}

function stableSignature(filing) {
  const canonical = Object.fromEntries(
    Object.entries(filing)
      .filter(([key]) => !key.startsWith("_"))
      .map(([key, value]) => [key, key === "filed" ? (parseDate(value) || value) : value])
      .sort(([a], [b]) => a.localeCompare(b))
  );
  return JSON.stringify(canonical);
}

export function normalizeDataset(raw) {
  if (!raw || !Array.isArray(raw.filings)) throw new Error("Invalid company filing data: expected a filings array.");
  const seen = new Set();
  const filings = raw.filings.map((source, index) => {
    const filing = {
      ...source,
      _index: index,
      _date: parseDate(source.filed),
      _revenueInr: source.form === "Accounts" ? toRupees(source.revenue, source.unit) : null,
      _profitInr: source.form === "Accounts" ? toRupees(source.profit, source.unit) : null,
      _isRevised: String(source.note || "").toLowerCase().includes("revised"),
    };
    const signature = `${filing.id || "missing-id"}:${stableSignature(source)}`;
    const duplicate = seen.has(signature);
    seen.add(signature);
    return { ...filing, _isDuplicate: duplicate };
  });
  const uniqueFilings = filings.filter((filing) => !filing._isDuplicate);
  const accountsByYear = new Map();
  uniqueFilings.filter((filing) => filing.form === "Accounts" && filing.financial_year).forEach((filing) => {
    const current = accountsByYear.get(filing.financial_year);
    if (!current || (filing._isRevised && !current._isRevised) ||
      (filing._isRevised === current._isRevised && filing._date > current._date)) accountsByYear.set(filing.financial_year, filing);
  });
  const financials = [...accountsByYear.values()]
    .filter((item) => item._revenueInr !== null && item._profitInr !== null)
    .sort((a, b) => a.financial_year.localeCompare(b.financial_year));
  return {
    company: raw.company || "Company name unavailable",
    note: raw.note || "",
    filings: [...filings].sort((a, b) => (a._date || "9999").localeCompare(b._date || "9999")),
    uniqueFilings,
    financials,
    duplicateCount: filings.filter((item) => item._isDuplicate).length,
  };
}


export function calculateFinancialMetrics(financials) {
  return financials.map((item, index) => {
    const previous = financials[index - 1];

    const currentYear = Number(item.financial_year?.slice(0, 4));
    const previousYear = Number(previous?.financial_year?.slice(0, 4));
    const isConsecutiveYear = Number.isFinite(currentYear) && Number.isFinite(previousYear) && currentYear - previousYear === 1;

    const revenueGrowth =
      previous && isConsecutiveYear && previous._revenueInr !== 0
        ? (
            (item._revenueInr - previous._revenueInr) /
            Math.abs(previous._revenueInr)
          ) * 100
        : null;

    const profitMargin =
      item._revenueInr !== 0 && Number.isFinite(item._profitInr)
        ? (item._profitInr / item._revenueInr) * 100
        : null;

    return {
      ...item,
      revenueGrowth,
      profitMargin,
    };
  });
}

export function formatINR(value, compact = false) {
  if (value == null || !Number.isFinite(value)) {
    return "—";
  }

  if (compact && Math.abs(value) >= 10000000) {
    return `₹${(value / 10000000).toFixed(2)} Cr`;
  }

  if (compact && Math.abs(value) >= 100000) {
    return `₹${(value / 100000).toFixed(1)} L`;
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercent(value) {
  return value == null || !Number.isFinite(value)
    ? "—"
    : `${value.toFixed(1)}%`;
}

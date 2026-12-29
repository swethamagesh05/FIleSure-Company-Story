import { FileText, CalendarDays, TrendingUp, AlertTriangle } from "lucide-react";
import { formatINR } from "../utils/financialCalculations";

export default function CompanyOverview({ company, filings = [], financials = [], issues = [], anomalies = [] }) {
  const latest = financials.at(-1);
  const cards = [
    { label: "Filing records", value: filings.length, note: "Including duplicate source entries", icon: FileText },
    { label: "Financial periods", value: financials.length, note: "Unique accounts periods", icon: CalendarDays },
    { label: "Latest revenue", value: formatINR(latest?._revenueInr, true), note: latest?.financial_year || "No accounts data", icon: TrendingUp },
    { label: "Data observations", value: issues.length + anomalies.length, note: `${issues.length} validation · ${anomalies.length} anomaly flags`, icon: AlertTriangle },
  ];
  return <><section className="company-banner"><div className="company-avatar">{(company || "Co").split(/\s+/).slice(0,2).map((part) => part[0]).join("").toUpperCase()}</div><div className="company-info"><h2>{company}</h2><p>Company filing and financial overview · Synthetic assessment dataset</p></div><div className="banner-status"><span className="status-dot"/> Dataset available</div></section><section className="stats-grid">{cards.map(({ label, value, note, icon: Icon }) => <article className="stat-card" key={label}><div className="stat-top"><span>{label}</span><Icon size={19}/></div><strong>{value}</strong><small>{note}</small></article>)}</section></>;
}

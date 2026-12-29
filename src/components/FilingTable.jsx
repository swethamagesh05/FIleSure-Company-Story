import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Copy, RefreshCw } from "lucide-react";

export default function FilingTable({ filings = [] }) {
  const [search, setSearch] = useState("");
  const [form, setForm] = useState("all");
  const [year, setYear] = useState("all");
  const forms = useMemo(() => [...new Set(filings.map((item) => item.form).filter(Boolean))].sort(), [filings]);
  const years = useMemo(() => [...new Set(filings.map((item) => item.financial_year).filter(Boolean))].sort(), [filings]);
  const filtered = filings.filter((item) => {
    const searchable = [item.id, item.form, item.financial_year, item.note, item.filed, item.name].filter(Boolean).join(" ").toLowerCase();
    return searchable.includes(search.toLowerCase()) && (form === "all" || item.form === form) && (year === "all" || item.financial_year === year);
  });
  return <section className="panel filings-panel"><div className="panel-heading filings-heading"><div><p className="eyebrow">SOURCE RECORDS</p><h3>Company filing history</h3><p className="section-description">All source records are retained. Duplicate records are flagged and excluded from financial calculations.</p></div><div className="filing-controls"><label className="search-box"><Search size={16}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search ID, person or form..."/></label><label className="filter-wrap"><SlidersHorizontal size={15}/><select className="filter-select" value={form} onChange={(event) => setForm(event.target.value)}><option value="all">All filing types</option>{forms.map((item) => <option key={item}>{item}</option>)}</select></label><select className="filter-select" value={year} onChange={(event) => setYear(event.target.value)}><option value="all">All financial years</option>{years.map((item) => <option key={item}>{item}</option>)}</select></div></div><div className="table-scroll"><table><thead><tr><th>Filing ID</th><th>Form / Type</th><th>Financial year</th><th>Filed date</th><th>Remarks / status</th></tr></thead><tbody>{filtered.map((item) => <tr key={`${item.id}-${item._index}`} className={item._isDuplicate ? "duplicate-row" : ""}><td className="filing-id">{item.id || "—"}</td><td>{item.form || "—"}</td><td>{item.financial_year || "—"}</td><td>{item._date || item.filed || "—"}</td><td><div className="filing-status">{item._isDuplicate && <span className="table-badge duplicate-badge"><Copy size={12}/> Duplicate</span>}{item._isRevised && <span className="table-badge revised-badge"><RefreshCw size={12}/> Revised</span>}{!item._isDuplicate && !item._isRevised && (item.note || "—")}</div></td></tr>)}</tbody></table>{!filtered.length && <div className="empty-state">No filings match these filters.</div>}</div><div className="table-footer">Showing {filtered.length} of {filings.length} source records · {filings.filter((item) => item._isDuplicate).length} duplicate flagged</div></section>;
}

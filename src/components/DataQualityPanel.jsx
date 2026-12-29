import { AlertTriangle, CheckCircle2, Info } from "lucide-react";

export default function DataQualityPanel({ issues = [], anomalies = [] }) {
  const items = [...issues.map((item) => ({ ...item, category: "Validation" })), ...anomalies];
  const critical = items.filter((item) => item.severity === "critical").length;
  const warnings = items.filter((item) => item.severity === "warning").length;
  const info = items.filter((item) => item.severity === "info").length;
  return <section className="panel quality-panel"><div className="panel-heading"><div><p className="eyebrow">RELIABILITY</p><h3>Data quality insights</h3><p className="section-description">Automated checks across the supplied filing records.</p></div><AlertTriangle size={20}/></div><div className="quality-counts"><div><strong>{critical}</strong><span>Critical</span></div><div><strong>{warnings}</strong><span>Warnings</span></div><div><strong>{info}</strong><span>Informational</span></div></div>{items.length ? <div className="quality-items">{items.map((item, index) => <article className={`quality-item severity-${item.severity || "info"}`} key={item.id || `${item.title}-${index}`}><div className="quality-icon">{item.severity === "critical" || item.severity === "warning" ? <AlertTriangle size={16}/> : <Info size={16}/>}</div><div><div className="quality-item-top"><strong>{item.title}</strong><span>{item.category || "Observation"}</span></div><p>{item.detail}</p></div></article>)}</div> : <div className="empty-state success-empty"><CheckCircle2 size={22}/><p>No data quality issues were detected by the configured checks.</p></div>}</section>;
}

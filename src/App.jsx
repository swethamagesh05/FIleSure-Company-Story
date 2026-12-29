import { Building2 } from "lucide-react";
import CompanyOverview from "./components/CompanyOverview";
import FinancialCharts from "./components/FinancialCharts";
import DataQualityPanel from "./components/DataQualityPanel";
import DirectorsSection from "./components/DirectorsSection";
import FilingTable from "./components/FilingTable";
import CompanyTimeline from "./components/CompanyTimeline";
import { useCompanyData } from "./hooks/useCompanyData";
import "./styles/global.css";

export default function App() {
  const { loading, error, data, issues = [], anomalies = [] } = useCompanyData();
  if (loading) return <div className="state-screen"><div className="loader"/><p>Preparing company story...</p></div>;
  if (error) return <div className="state-screen"><h2>Unable to load company data</h2><p>{error}</p><p>Check public/data/filings.json.</p></div>;
  const filings = data?.filings || [];
  const financials = data?.financials || [];
  return <main className="app-shell">
    <header className="topbar"><div className="brand"><div className="brand-mark">F</div><div><strong>FileSure</strong><span>Company intelligence</span></div></div><div className="topbar-right"><span className="live-dot"/>Synthetic assessment dataset loaded</div></header>
    <section className="page-heading"><div><p className="eyebrow">COMPANY PROFILE / INDIA</p><h1>Company Story</h1><p className="subtitle">Explore company filings, financial performance, leadership changes and data reliability.</p></div><div className="company-badge"><Building2 size={18}/> Private Limited</div></section>
    <CompanyOverview company={data.company} filings={filings} financials={financials} issues={issues} anomalies={anomalies}/>
    <section className="content-grid"><FinancialCharts financials={financials}/><DataQualityPanel issues={issues} anomalies={anomalies}/></section>
    <DirectorsSection filings={filings}/><CompanyTimeline filings={filings}/><FilingTable filings={filings}/>
    <footer className="footer"><span>FileSure · Company Story Dashboard</span><span>Built with React · Recharts · Deterministic data checks</span></footer>
  </main>;
}

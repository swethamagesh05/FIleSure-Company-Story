# FileSure — Company Story Dashboard

FileSure is a responsive company intelligence dashboard built with React, Vite, Recharts and Lucide. It transforms a synthetic company filing dataset into a financial overview, leadership summary, chronological filing timeline and explainable data-quality observations.

> **Dataset notice:** The supplied company and every figure in `public/data/filings.json` are fictional and intended for this assessment. The dashboard is a demonstration, not a source of legal or investment advice.

## Features

- Normalises ISO and `DD/MM/YYYY` filing dates into a consistent date format.
- Converts rupees, lakhs and crores into INR before financial comparisons.
- Detects exact duplicate filings even when the same date is represented in different formats. Duplicate records remain visible in filing history but are excluded from financial calculations.
- Selects revised accounts over the original filing for the same financial year.
- Calculates year-over-year revenue growth and profit margin.
- Flags missing financial years, unusual revenue movements and the loan chronology conflict present in the sample data.
- Derives a current director list from incorporation and subsequent director-change filings.
- Provides searchable filing history with filing-type and financial-year filters.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production checks

```bash
npm run lint
npm run build
npm run preview
```

## Project structure

```text
public/data/filings.json      Synthetic source data
src/components/               Dashboard sections
src/hooks/useCompanyData.js   Data loading and processing pipeline
src/utils/                    Normalisation, validation, anomaly and metric logic
src/styles/global.css         Responsive dashboard styling
```

## Data processing flow

`filings.json` → `useCompanyData` → `normalizeDataset` → `validateDataset` and `detectAnomalies` → `calculateFinancialMetrics` → dashboard components.

## Important interpretation notes

- A detected anomaly is a review signal, not proof that the underlying record is wrong.
- Missing years are not filled with zero values.
- The director panel is inferred only from the names and events included in this dataset; it is not a live or legally verified director register.
- Duplicate source records are preserved for transparency and flagged in the table and timeline.

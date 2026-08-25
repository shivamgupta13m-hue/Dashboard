# 📊 SalesPulse - Enterprise Analytical Sales Dashboard

An executive-level, high-density analytical Sales Dashboard web application built for multi-dimensional revenue forecasting, customer acquisition funnel tracking, territory breakdown, and real-time data sync with Supabase REST APIs and local JSON datastores.

---

## 🌟 Highlights & Features

- **Multi-Graph Analytical Center**:
  - **Revenue Dynamics & Target Forecast**: Dual-axis gross revenue, target benchmarks, and MRR.
  - **Customer Acquisition & Funnel**: Conversion tracking (*Leads $\rightarrow$ MQL $\rightarrow$ SQL $\rightarrow$ Won*) alongside acquisition costs (CAC).
  - **Regional Performance**: Doughnut territory market share and growth indicators.
  - **Product Line Yield**: Category-wise revenue performance matrix.
- **Floating Overlays**:
  - Dockable, collapsible, and hideable **Top Regions** and **Top Sales Reps** leaderboards.
- **Analytical Calendar Range Filter**:
  - Dual-month interactive calendar picker with quick presets (*Last 7D*, *Last 30D*, *QTD*, *YTD*, *All-time*).
- **Data Sync & Real-Time Connection Engine**:
  - Connected directly to Supabase REST API endpoint.
  - Auto-polling telemetry with heartbeat status.
  - Standalone editable `sales_data.json` file.
  - In-app JSON paste validator and file uploader.
  - CSV export for transactions.

---

## 🗂️ Core Files Overview

| File | Purpose |
|---|---|
| `index.html` / `dashboard.html` | The primary interactive web application (Single-file, zero dependency build). |
| `sales_data.json` | The standalone JSON datastore containing mock/fallback datasets. |
| `supabaseService.ts` | Integration module configured for live Supabase REST API requests. |
| `types.ts` | Complete TypeScript interfaces for transactions, metrics, and regional datasets. |
| `App.tsx` | Modular React / TypeScript component version of the dashboard. |
| `package.json` | Project dependencies and Vite build scripts. |

---

## 🚀 Quickstart

### 1. View Directly (No Build Step Required)
Open `index.html` or `dashboard.html` directly in any modern browser.

### 2. Run with React & Vite (Optional)
```bash
npm install
npm run dev
```

### 3. Deploying to GitHub Pages
1. Push this repository to GitHub.
2. Go to **Settings** $\rightarrow$ **Pages**.
3. Under **Branch**, select `main` and `/ (root)`, then click **Save**.
4. Your live dashboard is instantly accessible online!

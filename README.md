# StockFlow — Smart Inventory & Supply Chain Management System

A simple, clean inventory and supply chain dashboard built with React + Vite.
This is a front-end only project — all data is mock data defined in
`src/data/mockData.js`. There is no backend, database, or external API.

## Tech Stack

- React 18 + Vite
- React Router (client-side routing)
- Plain CSS (no Tailwind / Bootstrap)
- Chart.js via react-chartjs-2

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints in your terminal (usually `http://localhost:5173`).

## Project Structure

```
stockflow/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # React entry point + router setup
    ├── App.jsx                # Route definitions
    ├── index.css               # Global styles (green & white theme)
    ├── components/
    │   ├── Sidebar.jsx         # Left navigation
    │   ├── Header.jsx          # Top header bar
    │   ├── Layout.jsx          # Page shell (sidebar + header + content)
    │   ├── SummaryCard.jsx     # Dashboard summary card
    │   └── StatusBadge.jsx     # Colored status pill used in tables
    ├── data/
    │   └── mockData.js         # All mock products, inventory, suppliers
    └── pages/
        ├── Dashboard.jsx       # Summary cards + bar & pie charts
        ├── Products.jsx        # Product table
        ├── Inventory.jsx       # Stock quantities & warehouse locations
        ├── Suppliers.jsx       # Supplier directory
        └── Reports.jsx         # Inventory statistics + charts
```

## Pages

- **Dashboard** — Total Products, Total Stock, Low Stock, and Suppliers summary
  cards, plus a bar chart (stock by category) and a pie chart (status breakdown).
- **Products** — Table of all products with name, category, price, stock, and status.
- **Inventory** — Current stock quantities per product with warehouse location.
- **Suppliers** — Supplier name, contact, email, and the products each one supplies.
- **Reports** — Aggregate inventory statistics with supporting bar and pie charts.

## Notes

- All data is static/mock — editing `src/data/mockData.js` is the only way to
  change what's displayed.
- No authentication, backend, database, or animations are included, by design.

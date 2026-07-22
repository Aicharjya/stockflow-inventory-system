import { Bar, Pie } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'
import Layout from '../components/Layout.jsx'
import SummaryCard from '../components/SummaryCard.jsx'
import { getSummaryStats, getStockByCategory, getStatusBreakdown } from '../data/mockData.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend)

function Dashboard() {
  const stats = getSummaryStats()
  const stockByCategory = getStockByCategory()
  const statusBreakdown = getStatusBreakdown()

  const barData = {
    labels: Object.keys(stockByCategory),
    datasets: [
      {
        label: 'Stock Units',
        data: Object.values(stockByCategory),
        backgroundColor: '#2f9e5c',
        borderRadius: 6,
      },
    ],
  }

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, grid: { color: '#eef2ee' } },
      x: { grid: { display: false } },
    },
  }

  const pieData = {
    labels: Object.keys(statusBreakdown),
    datasets: [
      {
        data: Object.values(statusBreakdown),
        backgroundColor: ['#2f9e5c', '#f4b942', '#e05c5c'],
        borderColor: '#ffffff',
        borderWidth: 2,
      },
    ],
  }

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom' } },
  }

  return (
    <Layout title="Dashboard">
      <div className="summary-grid">
        <SummaryCard label="Total Products" value={stats.totalProducts} icon="📦" accent="green" />
        <SummaryCard label="Total Stock" value={stats.totalStock} icon="📊" accent="blue" />
        <SummaryCard label="Low Stock Items" value={stats.lowStock} icon="⚠️" accent="amber" />
        <SummaryCard label="Suppliers" value={stats.totalSuppliers} icon="🚚" accent="green" />
      </div>

      <div className="chart-grid">
        <div className="card chart-card">
          <h2 className="card-title">Stock by Category</h2>
          <div className="chart-wrapper">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
        <div className="card chart-card">
          <h2 className="card-title">Product Status Breakdown</h2>
          <div className="chart-wrapper">
            <Pie data={pieData} options={pieOptions} />
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Dashboard

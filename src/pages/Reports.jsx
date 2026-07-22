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
import { products, suppliers, getSummaryStats, getStatusBreakdown } from '../data/mockData.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend)

function Reports() {
  const stats = getSummaryStats()
  const statusBreakdown = getStatusBreakdown()

  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0)
  const avgPrice = Math.round(products.reduce((sum, p) => sum + p.price, 0) / products.length)
  const productsPerSupplier = (products.length / suppliers.length).toFixed(1)

  const topStockData = [...products]
    .sort((a, b) => b.stock - a.stock)
    .slice(0, 6)

  const barData = {
    labels: topStockData.map((p) => p.name),
    datasets: [
      {
        label: 'Stock Units',
        data: topStockData.map((p) => p.stock),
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
    <Layout title="Reports">
      <div className="summary-grid">
        <div className="stat-box">
          <p className="stat-label">Total Inventory Value</p>
          <p className="stat-value">₹{totalValue.toLocaleString('en-IN')}</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Average Product Price</p>
          <p className="stat-value">₹{avgPrice.toLocaleString('en-IN')}</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Products per Supplier</p>
          <p className="stat-value">{productsPerSupplier}</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Low / Out of Stock</p>
          <p className="stat-value">{stats.lowStock}</p>
        </div>
      </div>

      <div className="chart-grid">
        <div className="card chart-card">
          <h2 className="card-title">Top Stocked Products</h2>
          <div className="chart-wrapper">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
        <div className="card chart-card">
          <h2 className="card-title">Status Distribution</h2>
          <div className="chart-wrapper">
            <Pie data={pieData} options={pieOptions} />
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Reports

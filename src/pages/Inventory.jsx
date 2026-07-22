import Layout from '../components/Layout.jsx'
import { inventory } from '../data/mockData.js'

function Inventory() {
  return (
    <Layout title="Inventory">
      <div className="card">
        <h2 className="card-title">Current Stock</h2>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Quantity</th>
                <th>Warehouse Location</th>
                <th>Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item) => (
                <tr key={item.id}>
                  <td>{item.productName}</td>
                  <td>{item.quantity}</td>
                  <td>{item.warehouse}</td>
                  <td>{item.lastUpdated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  )
}

export default Inventory

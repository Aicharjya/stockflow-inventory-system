import Layout from '../components/Layout.jsx'
import { suppliers } from '../data/mockData.js'

function Suppliers() {
  return (
    <Layout title="Suppliers">
      <div className="card">
        <h2 className="card-title">Supplier Directory</h2>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Supplier Name</th>
                <th>Contact</th>
                <th>Email</th>
                <th>Supplied Products</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map((supplier) => (
                <tr key={supplier.id}>
                  <td>{supplier.name}</td>
                  <td>{supplier.contact}</td>
                  <td>{supplier.email}</td>
                  <td>
                    <div className="tag-list">
                      {supplier.products.map((product) => (
                        <span className="tag" key={product}>{product}</span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  )
}

export default Suppliers

// All data in this file is static mock data used for UI demonstration only.
// There is no backend, database, or API involved in this project.

export const products = [
  { id: 1, name: 'Wireless Mouse', category: 'Electronics', price: 799, stock: 120, status: 'In Stock' },
  { id: 2, name: 'Mechanical Keyboard', category: 'Electronics', price: 2499, stock: 45, status: 'In Stock' },
  { id: 3, name: 'USB-C Hub', category: 'Electronics', price: 1299, stock: 8, status: 'Low Stock' },
  { id: 4, name: 'Office Chair', category: 'Furniture', price: 6999, stock: 15, status: 'In Stock' },
  { id: 5, name: 'Standing Desk', category: 'Furniture', price: 12999, stock: 0, status: 'Out of Stock' },
  { id: 6, name: 'A4 Paper Ream', category: 'Stationery', price: 249, stock: 300, status: 'In Stock' },
  { id: 7, name: 'Ballpoint Pens (Box)', category: 'Stationery', price: 99, stock: 5, status: 'Low Stock' },
  { id: 8, name: 'LED Desk Lamp', category: 'Electronics', price: 899, stock: 60, status: 'In Stock' },
  { id: 9, name: 'Whiteboard Marker Set', category: 'Stationery', price: 349, stock: 0, status: 'Out of Stock' },
  { id: 10, name: 'Filing Cabinet', category: 'Furniture', price: 5499, stock: 12, status: 'In Stock' },
  { id: 11, name: '27" Monitor', category: 'Electronics', price: 15999, stock: 22, status: 'In Stock' },
  { id: 12, name: 'Packing Tape Roll', category: 'Packaging', price: 79, stock: 9, status: 'Low Stock' },
]

export const inventory = [
  { id: 1, productName: 'Wireless Mouse', quantity: 120, warehouse: 'Warehouse A - Imphal', lastUpdated: '2026-07-18' },
  { id: 2, productName: 'Mechanical Keyboard', quantity: 45, warehouse: 'Warehouse A - Imphal', lastUpdated: '2026-07-17' },
  { id: 3, productName: 'USB-C Hub', quantity: 8, warehouse: 'Warehouse B - Guwahati', lastUpdated: '2026-07-19' },
  { id: 4, productName: 'Office Chair', quantity: 15, warehouse: 'Warehouse C - Kolkata', lastUpdated: '2026-07-15' },
  { id: 5, productName: 'Standing Desk', quantity: 0, warehouse: 'Warehouse C - Kolkata', lastUpdated: '2026-07-12' },
  { id: 6, productName: 'A4 Paper Ream', quantity: 300, warehouse: 'Warehouse A - Imphal', lastUpdated: '2026-07-20' },
  { id: 7, productName: 'Ballpoint Pens (Box)', quantity: 5, warehouse: 'Warehouse B - Guwahati', lastUpdated: '2026-07-16' },
  { id: 8, productName: 'LED Desk Lamp', quantity: 60, warehouse: 'Warehouse A - Imphal', lastUpdated: '2026-07-18' },
  { id: 9, productName: 'Whiteboard Marker Set', quantity: 0, warehouse: 'Warehouse B - Guwahati', lastUpdated: '2026-07-11' },
  { id: 10, productName: 'Filing Cabinet', quantity: 12, warehouse: 'Warehouse C - Kolkata', lastUpdated: '2026-07-14' },
  { id: 11, productName: '27" Monitor', quantity: 22, warehouse: 'Warehouse A - Imphal', lastUpdated: '2026-07-19' },
  { id: 12, productName: 'Packing Tape Roll', quantity: 9, warehouse: 'Warehouse B - Guwahati', lastUpdated: '2026-07-20' },
]

export const suppliers = [
  { id: 1, name: 'BrightTech Distributors', contact: '+91 98765 43210', email: 'sales@brighttech.example.com', products: ['Wireless Mouse', 'Mechanical Keyboard', 'USB-C Hub'] },
  { id: 2, name: 'Comfort Furnishings Co.', contact: '+91 91234 56780', email: 'orders@comfortfurnish.example.com', products: ['Office Chair', 'Standing Desk', 'Filing Cabinet'] },
  { id: 3, name: 'PaperPlus Supplies', contact: '+91 90000 11223', email: 'info@paperplus.example.com', products: ['A4 Paper Ream', 'Ballpoint Pens (Box)', 'Whiteboard Marker Set'] },
  { id: 4, name: 'BrightLite Electronics', contact: '+91 99887 66554', email: 'support@brightlite.example.com', products: ['LED Desk Lamp', '27" Monitor'] },
  { id: 5, name: 'PackWell Materials', contact: '+91 93456 78901', email: 'contact@packwell.example.com', products: ['Packing Tape Roll'] },
]

// Derived summary stats used across the app
export const getSummaryStats = () => {
  const totalProducts = products.length
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0)
  const lowStock = products.filter((p) => p.status === 'Low Stock' || p.status === 'Out of Stock').length
  const totalSuppliers = suppliers.length
  return { totalProducts, totalStock, lowStock, totalSuppliers }
}

// Stock by category, used for bar chart
export const getStockByCategory = () => {
  const categories = {}
  products.forEach((p) => {
    categories[p.category] = (categories[p.category] || 0) + p.stock
  })
  return categories
}

// Product status breakdown, used for pie chart
export const getStatusBreakdown = () => {
  const counts = { 'In Stock': 0, 'Low Stock': 0, 'Out of Stock': 0 }
  products.forEach((p) => {
    counts[p.status] = (counts[p.status] || 0) + 1
  })
  return counts
}

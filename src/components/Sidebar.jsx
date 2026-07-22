import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Dashboard', icon: '📊', end: true },
  { to: '/products', label: 'Products', icon: '📦' },
  { to: '/inventory', label: 'Inventory', icon: '🏬' },
  { to: '/suppliers', label: 'Suppliers', icon: '🚚' },
  { to: '/reports', label: 'Reports', icon: '📈' },
]

function Sidebar({ isOpen, onLinkClick }) {
  return (
    <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-brand">
        <span className="sidebar-brand-mark">SF</span>
        <span className="sidebar-brand-name">StockFlow</span>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onLinkClick}
            className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
          >
            <span className="sidebar-icon" aria-hidden="true">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <p>Smart Inventory &amp;<br />Supply Chain System</p>
      </div>
    </aside>
  )
}

export default Sidebar

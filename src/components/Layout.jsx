import { useState } from 'react'
import Sidebar from './Sidebar.jsx'
import Header from './Header.jsx'

function Layout({ title, children }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="app-shell">
      <Sidebar isOpen={menuOpen} onLinkClick={() => setMenuOpen(false)} />
      {menuOpen && <div className="sidebar-overlay" onClick={() => setMenuOpen(false)} />}
      <div className="app-main">
        <Header title={title} onMenuClick={() => setMenuOpen((open) => !open)} />
        <main className="page-content">{children}</main>
      </div>
    </div>
  )
}

export default Layout

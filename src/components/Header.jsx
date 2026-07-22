function Header({ title, onMenuClick }) {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-btn" onClick={onMenuClick} aria-label="Toggle menu">
          ☰
        </button>
        <h1 className="header-title">{title}</h1>
      </div>
      <div className="header-right">
        <div className="header-user">
          <span className="header-user-avatar">A</span>
          <span className="header-user-name">Admin</span>
        </div>
      </div>
    </header>
  )
}

export default Header

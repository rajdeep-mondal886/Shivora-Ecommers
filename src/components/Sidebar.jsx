export default function Sidebar({ menuOpen, setMenuOpen, page, setPage, cartCount, dark, setDark, onLogout, user }) {
  const navItems = [
    { name: "Dashboard", icon: "▦" }, { name: "Products", icon: "◇" },
    { name: "Cart", icon: "🛍" }, { name: "Orders", icon: "↗" }, { name: "Profile", icon: "○" },
  ];
  return (
    <aside className={`sidebar ${menuOpen ? "" : "sidebar-collapsed"}`}>
      <div className="side-brand">
        <button className="brand brand-home" data-tooltip="Shivora" onClick={() => setPage("Dashboard")} aria-label="Shivora home">shivora<span>.</span></button>
        <button className="icon-btn collapse-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button>
      </div>
      {menuOpen && <p className="side-caption">WORKSPACE</p>}
      <nav>
        {navItems.map(item => <button key={item.name} data-tooltip={item.name} className={`nav-item ${page === item.name ? "active" : ""}`} onClick={() => setPage(item.name)}>
          <span className="nav-icon">{item.icon}</span>
          {menuOpen && <span>{item.name}</span>}{item.name === "Cart" && <b className="nav-count" aria-label={`${cartCount} items in cart`}>{cartCount}</b>}
        </button>)}
      </nav>
      <div className="sidebar-bottom">
        <button className="nav-item" data-tooltip={dark ? "Light mode" : "Dark mode"} onClick={() => setDark(!dark)}><span className="nav-icon">{dark ? "☀" : "◐"}</span>{menuOpen && <span>{dark ? "Light mode" : "Dark mode"}</span>}</button>
        <button className="nav-item logout-link" data-tooltip="Logout" onClick={onLogout}><span className="nav-icon">↪</span>{menuOpen && <span>Logout</span>}</button>
        <div className="side-user"><div className="avatar">{user.name?.[0]?.toUpperCase() || "S"}</div>{menuOpen && <div><strong>{user.name}</strong><small>{user.email}</small></div>}</div>
      </div>
    </aside>
  );
}

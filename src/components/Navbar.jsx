export default function Navbar({ menuOpen, setMenuOpen, page, user, setPage }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-btn mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <span className="breadcrumb">Store / <strong>{page}</strong></span>
      </div>
      <div className="topbar-right">
        <span className="status-dot" />{" "}
        <span className="muted">Welcome back, {user.name.split(" ")[0]}</span>
        <button className="avatar avatar-button" onClick={() => setPage("Profile")}>
          {user.name?.[0]?.toUpperCase()}
        </button>
      </div>
    </header>
  );
}

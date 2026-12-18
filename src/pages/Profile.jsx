
export default function Profile({ user, orders, cartCount, cart, money, setPage, onLogout }) {
  return (
<>
              <div className="page-heading">
                <div>
                  <p className="eyebrow">YOUR ACCOUNT</p>
                  <h1>Personal details.</h1>
                  <p className="muted">
                    The details behind your Shivora experience.
                  </p>
                </div>
              </div>
              <section className="profile-card">
                <div className="profile-cover" />
                <div className="profile-body">
                  <div className="profile-avatar">
                    {user.name?.[0]?.toUpperCase()}
                  </div>
                  <h2>{user.name}</h2>
                  <p className="muted">{user.email}</p>
                  <div className="profile-details">
                    <div>
                      <small>FULL NAME</small>
                      <strong>{user.name}</strong>
                    </div>
                    <div>
                      <small>EMAIL ADDRESS</small>
                      <strong>{user.email}</strong>
                    </div>
                    <div>
                      <small>ORDERS PLACED</small>
                      <button className="profile-shortcut" onClick={() => setPage("Orders")}>{orders.length} · View orders →</button>
                    </div>
                    <div>
                      <small>CART ITEMS</small>
                      <button className="profile-shortcut" onClick={() => setPage("Cart")}>{cartCount} · View cart →</button>
                    </div>
                  </div>
                  <div className="profile-shortcuts">
                    <button className="primary-btn" onClick={() => setPage("Orders")}>View placed orders ({orders.length})</button>
                    <button className="outline-btn" onClick={() => setPage("Cart")}>View cart ({cartCount})</button>
                  </div>
                  <button className="outline-btn" onClick={onLogout}>
                    Log out of Shivora ↗
                  </button>
                </div>
              </section>
            </>
  );
}

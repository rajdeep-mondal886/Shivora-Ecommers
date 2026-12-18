import ProductCard from "../components/ProductCard.jsx";
export function Stat({ title, value, icon, note }) {
  return (
    <article className="stat-card">
      <div className="stat-top"><span>{title}</span><i>{icon}</i></div>
      <strong>{value}</strong><small>{note}</small>
    </article>
  );
}

export default function Dashboard({ products, addToCart, buyNow, setPage, cartCount, cartValue, orders, money }) {
  return (
<>
              <div className="page-heading">
                <div>
                  <p className="eyebrow">OVERVIEW</p>
                  <h1>Your space, your style.</h1>
                  <p className="muted">
                    A little look at what's happening in your store.
                  </p>
                </div>
                <button
                  className="primary-btn"
                  onClick={() => setPage("Products")}
                >
                  Explore products <span>→</span>
                </button>
              </div>
              <div className="stats-grid">
                <Stat
                  title="Total Products"
                  value={products.length}
                  icon="◇"
                  note="Curated for discovery"
                />
                <Stat
                  title="Cart Items"
                  value={cartCount}
                  icon="🛍"
                  note="Items in your bag"
                />
                <Stat
                  title="Total Cart Value"
                  value={money(cartValue)}
                  icon="$"
                  note="Your current selection"
                />
                <Stat
                  title="Total Orders"
                  value={orders.length}
                  icon="↗"
                  note="Orders placed"
                />
              </div>
              <section className="welcome-banner">
                <div>
                  <p className="eyebrow">A GOOD DAY TO DISCOVER</p>
                  <h2>
                    Good things are
                    <br />
                    just a click away.
                  </h2>
                  <p>
                    Explore pieces picked to make everyday feel a little more
                    special.
                  </p>
                  <button
                    className="light-btn"
                    onClick={() => setPage("Products")}
                  >
                    Browse collection →
                  </button>
                </div>
                <div className="banner-shape">
                  S<span>®</span>
                </div>
              </section>
              <div className="section-title">
                <div>
                  <p className="eyebrow">HANDPICKED FOR YOU</p>
                  <h2>Popular right now</h2>
                </div>
                <button
                  className="text-btn"
                  onClick={() => setPage("Products")}
                >
                  View all →
                </button>
              </div>
              <div className="product-grid">
                {products.slice(0, 4).map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    add={addToCart}
                    buy={buyNow}
                  />
                ))}
              </div>
            </>
  );
}

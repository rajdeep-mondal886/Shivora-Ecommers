import ProductCard from "../components/ProductCard.jsx";

export default function Products({ search, setSearch, category, setCategory, categories, price, setPrice, loading, filtered, addToCart, buyNow }) {
  return (
<>
              <div className="page-heading">
                <div>
                  <p className="eyebrow">THE SHIVORA COLLECTION</p>
                  <h1>Find your next favourite.</h1>
                  <p className="muted">
                    Good design, everyday essentials, and little joys.
                  </p>
                </div>
              </div>
              <div className="filters">
                <div className="search-wrap">
                  <span>⌕</span>
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search products..."
                  />
                </div>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  aria-label="Filter by category"
                >
                  {categories.map((c) => (
                    <option value={c} key={c}>
                      {c === "all"
                        ? "All categories"
                        : c.charAt(0).toUpperCase() + c.slice(1)}
                    </option>
                  ))}
                </select>
                <select
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  aria-label="Filter by price"
                >
                  <option value="all">All prices</option>
                  <option value="under50">Under $50</option>
                  <option value="over100">Above $100</option>
                </select>
              </div>
              {loading ? (
                <div className="empty-state">Loading the collection...</div>
              ) : (
                <div className="product-grid">
                  {filtered.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      add={addToCart}
                      buy={buyNow}
                    />
                  ))}
                </div>
              )}
              {!loading && !filtered.length && (
                <div className="empty-state">
                  No products match those filters. Try another search.
                </div>
              )}
            </>
  );
}

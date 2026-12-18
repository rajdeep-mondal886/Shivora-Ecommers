import { useNavigate } from "react-router-dom";

export default function ProductCard({ product, add, buy }) {
  const navigate = useNavigate();
  const inStock = product.stock > 0;
  const openDetails = () => navigate(`/product/${product.id}`);
  return (
    <article className="product-card">
      <button className="product-image product-image-button" onClick={openDetails} aria-label={`View ${product.title} details`}>
        <img src={product.thumbnail} alt={product.title} />
        <span className="product-category">{product.category}</span>
      </button>
      <div className="product-details">
        <h3 className="product-name product-name-link" onClick={openDetails} role="link" tabIndex={0} onKeyDown={e => (e.key === "Enter" || e.key === " ") && openDetails()}>{product.title}</h3>
        <div className="product-rating"><span>★</span><span>{Number(product.rating || 0).toFixed(1)}</span></div>
        <div className="product-price-row"><strong className="product-price">${Number(product.price).toFixed(2)}</strong><span className={inStock ? "in-stock" : "out-stock"}>{inStock ? "In Stock" : "Out of Stock"}</span></div>
        <p className="stock-count">{inStock ? `${product.stock} items available` : "Currently unavailable"}</p>
      </div>
      <div className="product-actions">
        <button className="add-btn" disabled={!inStock} onClick={() => add(product)}>Add to Cart</button>
        <button className="buy-btn" disabled={!inStock} onClick={() => buy(product)}>Buy Now</button>
      </div>
    </article>
  );
}

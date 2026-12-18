import { useNavigate } from "react-router-dom";

export default function ProductDetails({ productId, products, loading, addToCart, buyNow, money }) {
  const navigate = useNavigate();
  const product = products.find((item) => String(item.id) === String(productId));

  if (loading) return <div className="empty-state">Loading product details...</div>;
  if (!product) return <div className="empty-state"><h2>Product not found</h2><button className="primary-btn" onClick={() => navigate("/products")}>Back to products</button></div>;

  return (
    <section className="product-detail-page">
      <button className="text-btn back-link" onClick={() => navigate(-1)}>← Back</button>
      <div className="product-detail-layout">
        <div className="product-detail-gallery">
          <img src={product.thumbnail} alt={product.title} />
        </div>
        <div className="product-detail-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="detail-rating">★ {Number(product.rating || 0).toFixed(1)} / 5 <span>({product.stock} in stock)</span></p>
          <p className="detail-price">{money(product.price)}</p>
          {product.discountPercentage > 0 && <p className="muted">{Number(product.discountPercentage).toFixed(0)}% discount</p>}
          <p className="detail-description">{product.description}</p>
          <dl className="product-specs">
            <div><dt>Brand</dt><dd>{product.brand || "Not specified"}</dd></div>
            <div><dt>Category</dt><dd>{product.category}</dd></div>
            <div><dt>Availability</dt><dd>{product.stock > 0 ? "In stock" : "Out of stock"}</dd></div>
            <div><dt>SKU</dt><dd>{product.sku || product.id}</dd></div>
          </dl>
          <div className="detail-actions">
            <button className="add-btn" disabled={product.stock <= 0} onClick={() => addToCart(product)}>Add to Cart</button>
            <button className="buy-btn" disabled={product.stock <= 0} onClick={() => buyNow(product)}>Buy Now</button>
          </div>
        </div>
      </div>
    </section>
  );
}

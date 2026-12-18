
export default function Cart({ cart, setCart, cartValue, money, checkout, setPage }) {
  return (
<>
              <div className="page-heading">
                <div>
                  <p className="eyebrow">YOUR SELECTION</p>
                  <h1>Your shopping bag.</h1>
                  <p className="muted">
                    Everything you love, all in one place.
                  </p>
                </div>
              </div>
              {!cart.length ? (
                <div className="empty-state">
                  <div className="empty-icon">🛍</div>
                  <h2>Your bag is taking a little break.</h2>
                  <p className="muted">Find something lovely to add.</p>
                  <button
                    className="primary-btn"
                    onClick={() => setPage("Products")}
                  >
                    Explore products →
                  </button>
                </div>
              ) : (
                <div className="cart-layout">
                  <div className="cart-list">
                    {cart.map((item) => (
                      <div className="cart-row" key={item.id}>
                        <img src={item.thumbnail} />
                        <div className="cart-info">
                          <strong>{item.title}</strong>
                          <span className="muted">{money(item.price)}</span>
                          <div className="qty-control">
                            <button
                              onClick={() =>
                                setCart((c) =>
                                  c.map((x) =>
                                    x.id === item.id
                                      ? { ...x, qty: Math.max(1, x.qty - 1) }
                                      : x,
                                  ),
                                )
                              }
                            >
                              −
                            </button>
                            <span>{item.qty}</span>
                            <button
                              onClick={() =>
                                setCart((c) =>
                                  c.map((x) =>
                                    x.id === item.id
                                      ? { ...x, qty: x.qty + 1 }
                                      : x,
                                  ),
                                )
                              }
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <strong>{money(item.price * item.qty)}</strong>
                        <button
                          className="remove-btn"
                          onClick={() =>
                            setCart((c) => c.filter((x) => x.id !== item.id))
                          }
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                  <aside className="summary-card">
                    <h3>Order summary</h3>
                    <div>
                      <span>Subtotal</span>
                      <strong>{money(cartValue)}</strong>
                    </div>
                    <div>
                      <span>Shipping</span>
                      <strong>Free</strong>
                    </div>
                    <hr />
                    <div className="summary-total">
                      <span>Total</span>
                      <strong>{money(cartValue)}</strong>
                    </div>
                    <button className="primary-btn full" onClick={checkout}>
                      Continue to payment →
                    </button>
                  </aside>
                </div>
              )}
            </>
  );
}

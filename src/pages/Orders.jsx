
export default function Orders({ orders, money, setPage, cancelOrder }) {
  return (
<>
              <div className="page-heading">
                <div>
                  <p className="eyebrow">YOUR PURCHASES</p>
                  <h1>Order history.</h1>
                  <p className="muted">All your good finds, in one place.</p>
                </div>
              </div>
              {!orders.length ? (
                <div className="empty-state">
                  <div className="empty-icon">↗</div>
                  <h2>No orders just yet.</h2>
                  <p className="muted">
                    Your next favourite thing is out there.
                  </p>
                  <button
                    className="primary-btn"
                    onClick={() => setPage("Products")}
                  >
                    Start exploring →
                  </button>
                </div>
              ) : (
                <div className="orders-list">
                  {orders.map((order) => (
                    <article className="order-card" key={order.id}>
                      <div className="order-head">
                        <div>
                          <small>ORDER #{String(order.id).slice(-6)}</small>
                          <strong>{order.date}</strong>
                        </div>
                        <span className={`order-status ${order.status === "Cancelled" ? "status-cancelled" : ""}`}>{order.status || "Confirmed"}</span>
                      </div>
                      {order.items.map((item, i) => (
                        <div className="order-line" key={i}>
                          <span>
                            {item.title} × {item.qty}
                          </span>
                          <strong>{money(item.price * item.qty)}</strong>
                        </div>
                      ))}
                      <div className="order-total">
                        <span>Order total</span>
                        <strong>{money(order.total)}</strong>
                      </div>
                      {order.paymentMethod && <p className="order-payment">Payment: {order.paymentMethod.toUpperCase()} · {order.paymentReference}</p>}
                      {order.status !== "Cancelled" && <button className="outline-btn cancel-order-btn" onClick={() => { if (window.confirm("Cancel this order?")) cancelOrder(order.id); }}>Cancel order</button>}
                    </article>
                  ))}
                </div>
              )}
            </>
  );
}

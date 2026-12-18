import { useState } from "react";

export default function Checkout({ items, total, money, onPay, onCancel }) {
  const [method, setMethod] = useState("upi");
  const [name, setName] = useState("");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (!name.trim()) return setError("Please enter the name for this order.");
    if (method !== "cod" && !reference.trim()) return setError("Enter a demo payment reference to continue.");
    onPay({ method, name: name.trim(), reference: reference.trim() });
  };

  return <section className="checkout-page">
    <div className="page-heading"><div><p className="eyebrow">SECURE CHECKOUT</p><h1>Review & pay.</h1><p className="muted">Choose a payment method to complete this demo order.</p></div></div>
    <div className="checkout-layout">
      <form className="summary-card checkout-form" onSubmit={submit}>
        <h2>Payment details</h2>
        <label>Full name<input value={name} onChange={e => setName(e.target.value)} placeholder="Name on order" /></label>
        <fieldset><legend>Payment method</legend>
          <label className="payment-choice"><input type="radio" name="payment" value="upi" checked={method === "upi"} onChange={e => setMethod(e.target.value)} /> UPI (demo)</label>
          <label className="payment-choice"><input type="radio" name="payment" value="card" checked={method === "card"} onChange={e => setMethod(e.target.value)} /> Credit / debit card (demo)</label>
          <label className="payment-choice"><input type="radio" name="payment" value="cod" checked={method === "cod"} onChange={e => setMethod(e.target.value)} /> Cash on delivery</label>
        </fieldset>
        {method !== "cod" && <label>{method === "upi" ? "Demo UPI reference" : "Demo card reference"}<input value={reference} onChange={e => setReference(e.target.value)} placeholder={method === "upi" ? "example@upi" : "DEMO-CARD-1234"} /></label>}
        {error && <p className="form-message">{error}</p>}
        <p className="payment-disclaimer">Demo checkout only. No real payment is processed. Connect a payment gateway and backend before accepting real payments.</p>
        <button className="primary-btn full" type="submit">{method === "cod" ? "Place COD order" : "Confirm demo payment"} · {money(total)}</button>
        <button className="outline-btn full cancel-checkout" type="button" onClick={onCancel}>Cancel and return</button>
      </form>
      <aside className="summary-card"><h2>Your order</h2>{items.map(item => <div className="checkout-item" key={item.id}><span>{item.title} × {item.qty}</span><strong>{money(item.price * item.qty)}</strong></div>)}<hr/><div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div></aside>
    </div>
  </section>;
}

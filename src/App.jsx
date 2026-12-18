import { useEffect, useMemo, useState } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import axios from "axios";
import "./App.css";
import Sidebar from "./components/Sidebar.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import { StoreContext } from "./context/StoreContext.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Products from "./pages/Products.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Checkout from "./pages/Checkout.jsx";
import Cart from "./pages/Cart.jsx";
import Orders from "./pages/Orders.jsx";
import Profile from "./pages/Profile.jsx";

const SESSION_KEY = "shivora_session";
const CART_KEY = "shivora_cart";
const ORDERS_KEY = "shivora_orders";
function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function Store({ user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(true);
  const [dark, setDark] = useState(read("shivora_theme", false));
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [price, setPrice] = useState("all");
  const [cart, setCart] = useState(read(CART_KEY, []));
  const [orders, setOrders] = useState(read(ORDERS_KEY, []));
  const [checkoutDraft, setCheckoutDraft] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const isProductPage = location.pathname.startsWith("/product/");
  const isCheckoutPage = location.pathname === "/checkout";
  const pageRoutes = {
    "/": "Dashboard",
    "/dashboard": "Dashboard",
    "/products": "Products",
    "/cart": "Cart",
    "/orders": "Orders",
    "/profile": "Profile",
    "/checkout": "Checkout",
  };
  const page = isProductPage
    ? "Product Details"
    : pageRoutes[location.pathname] || "Dashboard";
  const setPage = (name) => navigate(`/${name.toLowerCase()}`);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);
  useEffect(() => {
    localStorage.setItem("shivora_theme", JSON.stringify(dark));
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products?limit=100")
      .then((res) => setProducts(res.data.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(
    () => ["all", ...new Set(products.map((p) => p.category))],
    [products],
  );
  const filtered = products.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (price === "all" ||
        (price === "under50"
          ? p.price < 50
          : price === "over100"
            ? p.price > 100
            : true)) &&
      p.title.toLowerCase().includes(search.toLowerCase()),
  );
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartValue = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const addToCart = (product) =>
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      return found
        ? current.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
          )
        : [
            ...current,
            {
              id: product.id,
              title: product.title,
              price: product.price,
              thumbnail: product.thumbnail,
              qty: 1,
            },
          ];
    });
  const startCheckout = (items) => {
    if (!items?.length) return;
    const snapshot = items.map((item) => ({ ...item }));
    setCheckoutDraft({
      items: snapshot,
      total: snapshot.reduce((sum, item) => sum + item.price * item.qty, 0),
      fromCart: items === cart,
    });
    navigate("/checkout");
  };
  const buyNow = (product) =>
    startCheckout([
      {
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        qty: 1,
      },
    ]);
  const checkout = () => startCheckout(cart);
  const completePayment = (payment) => {
    if (!checkoutDraft) return;
    const order = {
      id: Date.now(),
      items: checkoutDraft.items,
      total: checkoutDraft.total,
      date: new Date().toLocaleString(),
      status:
        payment.method === "cod" ? "Placed - Cash on delivery" : "Paid (demo)",
      paymentMethod: payment.method,
      paymentReference: payment.reference || "COD",
      customerName: payment.name,
    };
    setOrders((current) => [order, ...current]);
    if (checkoutDraft.fromCart) setCart([]);
    setCheckoutDraft(null);
    navigate("/orders");
  };
  const cancelOrder = (id) =>
    setOrders((current) =>
      current.map((order) =>
        order.id === id
          ? {
              ...order,
              status: "Cancelled",
              cancelledAt: new Date().toLocaleString(),
            }
          : order,
      ),
    );
  const money = (n) => `$${Number(n).toFixed(2)}`;

  return (
    <StoreContext.Provider
      value={{
        user,
        products,
        cart,
        setCart,
        orders,
        setOrders,
        dark,
        setDark,
        addToCart,
        buyNow,
        checkout,
      }}
    >
      <div className={`app-shell ${dark ? "dark" : ""}`}>
        <Sidebar
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          page={page}
          setPage={setPage}
          cartCount={cartCount}
          dark={dark}
          setDark={setDark}
          onLogout={onLogout}
          user={user}
        />
        <main className="main-area">
          <Navbar
            menuOpen={menuOpen}
            setMenuOpen={setMenuOpen}
            page={page}
            user={user}
            setPage={setPage}
          />
          <div className="page-content">
            {page === "Dashboard" && (
              <Dashboard
                products={products}
                addToCart={addToCart}
                buyNow={buyNow}
                setPage={setPage}
                cartCount={cartCount}
                cartValue={cartValue}
                orders={orders}
                money={money}
              />
            )}
            {page === "Products" && (
              <Products
                search={search}
                setSearch={setSearch}
                category={category}
                setCategory={setCategory}
                categories={categories}
                price={price}
                setPrice={setPrice}
                loading={loading}
                filtered={filtered}
                addToCart={addToCart}
                buyNow={buyNow}
              />
            )}
            {isProductPage && (
              <ProductDetails
                productId={location.pathname.split("/")[2]}
                products={products}
                loading={loading}
                addToCart={addToCart}
                buyNow={buyNow}
                money={money}
              />
            )}
            {isCheckoutPage &&
              (checkoutDraft ? (
                <Checkout
                  items={checkoutDraft.items}
                  total={checkoutDraft.total}
                  money={money}
                  onPay={completePayment}
                  onCancel={() => {
                    setCheckoutDraft(null);
                    navigate(checkoutDraft.fromCart ? "/cart" : "/products");
                  }}
                />
              ) : (
                <div className="empty-state">
                  <h2>No checkout in progress</h2>
                  <button
                    className="primary-btn"
                    onClick={() => setPage("Products")}
                  >
                    Browse products
                  </button>
                </div>
              ))}
            {page === "Cart" && (
              <Cart
                cart={cart}
                setCart={setCart}
                cartValue={cartValue}
                money={money}
                checkout={checkout}
                setPage={setPage}
              />
            )}
            {page === "Orders" && (
              <Orders
                orders={orders}
                money={money}
                setPage={setPage}
                cancelOrder={cancelOrder}
              />
            )}
            {page === "Profile" && (
              <Profile
                user={user}
                orders={orders}
                cartCount={cartCount}
                cart={cart}
                money={money}
                setPage={setPage}
                onLogout={onLogout}
              />
            )}
          </div>
          <Footer />
        </main>
      </div>
    </StoreContext.Provider>
  );
}

function AppContent() {
  const [user, setUser] = useState(() => read(SESSION_KEY, null));
  const navigate = useNavigate();
  const location = useLocation();
  const handleLogin = (nextUser) => {
    setUser(nextUser);
    navigate("/dashboard");
  };
  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    navigate("/login");
  };
  if (user) return <Store user={user} onLogout={logout} />;
  return location.pathname === "/register" ? (
    <Register onLogin={handleLogin} />
  ) : (
    <Login onLogin={handleLogin} />
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<AppContent />} />
      </Routes>
    </BrowserRouter>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";

const USERS_KEY = "shivora_users";
const SESSION_KEY = "shivora_session";

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function AuthPageInner({ onLogin, mode }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const submit = (event) => {
    event.preventDefault();
    const users = read(USERS_KEY, []);
    const normalizedEmail = email.trim().toLowerCase();
    if (mode === "register") {
      if (users.some((user) => user.email === normalizedEmail))
        return setMessage("An account with this email already exists.");
      const user = { name: name.trim(), email: normalizedEmail, password };
      localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
      localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({ name: user.name, email: user.email }),
      );
      onLogin({ name: user.name, email: user.email });
    } else {
      const user = users.find(
        (item) => item.email === normalizedEmail && item.password === password,
      );
      if (!user)
        return setMessage("Incorrect email or password. Please try again.");
      localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({ name: user.name, email: user.email }),
      );
      onLogin({ name: user.name, email: user.email });
    }
  };
  return (
    <main className="auth-shell">
      <section className="auth-art">
        <div className="brand brand-light">
          shivora<span>.</span>
        </div>
        <div>
          <p className="eyebrow">THE EVERYDAY EDIT</p>
          <h1>
            Find your
            <br />
            <em>kind of</em> wonderful.
          </h1>
          <p>Thoughtful finds for the way you live.</p>
        </div>
        <div className="art-orbit">S</div>
        <small>DISCOVER · LOVE · REPEAT</small>
      </section>
      <section className="auth-panel">
        <div className="auth-card">
          <div className="brand">
            shivora<span>.</span>
          </div>
          <p className="eyebrow">
            WELCOME {mode === "login" ? "BACK" : "ABOARD"}
          </p>
          <h2>
            {mode === "login"
              ? "Sign in to your account"
              : "Create your account"}
          </h2>
          <p className="muted">
            {mode === "login"
              ? "Your next favourite thing is waiting."
              : "Join Shivora and make room for good finds."}
          </p>
          <form onSubmit={submit}>
            {mode === "register" && (
              <label>
                Full name
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </label>
            )}
            <label>
              Email address
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>
            <label>
              Password
              <input
                required
                minLength={6}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
              />
            </label>
            {message && <p className="form-message">{message}</p>}
            <button className="primary-btn full" type="submit">
              {mode === "login" ? "Sign in" : "Create account"} <span>→</span>
            </button>
          </form>
          <p className="switch-auth">
            {mode === "login"
              ? "Don't have an account?"
              : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() => {
                navigate(mode === "login" ? "/register" : "/login");
                setMessage("");
              }}
            >
              {mode === "login" ? "Create one" : "Sign in"}
            </button>
          </p>
          <p className="auth-note">
            Demo authentication · saved in this browser
          </p>
        </div>
      </section>
    </main>
  );
}
export default function Login({ onLogin }) {
  return <AuthPage mode="login" onLogin={onLogin} />;
}
export function AuthPage({ onLogin, mode }) {
  return <AuthPageInner mode={mode} onLogin={onLogin} />;
}

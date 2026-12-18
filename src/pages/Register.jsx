import { AuthPage } from "./Login.jsx";

export default function Register({ onLogin }) {
  return <AuthPage mode="register" onLogin={onLogin} />;
}

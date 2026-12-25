import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../modules/booking/bookingApi.js";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const data = await login(email, password);
      sessionStorage.setItem("accessToken", data.token);
      sessionStorage.setItem("user", JSON.stringify(data.user));
      navigate("/bookings");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          background: "#fff",
          borderRadius: 16,
          padding: "36px 32px",
          boxShadow: "0 10px 30px rgba(11, 61, 46, 0.12)",
          border: "1px solid #e5e7eb",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div
            style={{
              width: 56,
              height: 56,
              margin: "0 auto 14px",
              borderRadius: "50%",
              background: "#0b3d2e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 26,
            }}
          >
            🔐
          </div>
          <h1 style={{ margin: 0, fontSize: 26, color: "#0b3d2e" }}>Вход в систему</h1>
          <p style={{ margin: "8px 0 0", color: "#6b7280", fontSize: 14 }}>
            Войдите, чтобы записываться и управлять записями
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>
            Email
            <input
              type="email"
              placeholder="ivan@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="username"
              style={{
                width: "100%",
                marginTop: 6,
                padding: "12px 14px",
                borderRadius: 10,
                border: "1px solid #d1d5db",
                fontSize: 15,
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </label>

          <label style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>
            Пароль
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              style={{
                width: "100%",
                marginTop: 6,
                padding: "12px 14px",
                borderRadius: 10,
                border: "1px solid #d1d5db",
                fontSize: 15,
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </label>

          {error && (
            <div
              style={{
                background: "#fef2f2",
                border: "1px solid #fecaca",
                color: "#b91c1c",
                borderRadius: 10,
                padding: "10px 12px",
                fontSize: 14,
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: 6,
              padding: "13px 16px",
              borderRadius: 10,
              border: "none",
              background: loading ? "#9ca3af" : "#0b3d2e",
              color: "#fff",
              fontSize: 15,
              fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              transition: "background 0.2s",
            }}
          >
            {loading ? "Вход..." : "Войти"}
          </button>
        </form>

        <p style={{ marginTop: 20, textAlign: "center", fontSize: 13, color: "#6b7280" }}>
          Нет аккаунта?{" "}
          <Link to="/" style={{ color: "#0b3d2e", fontWeight: 600, textDecoration: "none" }}>
            Вернуться в каталог
          </Link>
        </p>
      </div>
    </div>
  );
}
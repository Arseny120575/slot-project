import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getMyBookings,
  getOrganizationBookings,
  cancelBooking,
} from "../modules/booking/bookingApi.js";

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const user = JSON.parse(sessionStorage.getItem("user") || "null");

  const loadBookings = async () => {
    setLoading(true);
    setError(null);
    try {
      let data;
      if (!user) data = [];
      else if (user.role === "CLIENT") data = await getMyBookings();
      else data = await getOrganizationBookings();
      setBookings(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm("Вы уверены, что хотите отменить запись?")) return;
    try {
      await cancelBooking(id);
      loadBookings();
    } catch (err) {
      alert("Ошибка при отмене: " + err.message);
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 20px" }}>
      <Link
        to="/"
        style={{
          display: "inline-block",
          marginBottom: 18,
          color: "#0b3d2e",
          textDecoration: "none",
          fontWeight: 600,
        }}
      >
        ← Назад в каталог
      </Link>

      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 8 }}>
        <h1 style={{ margin: 0, color: "#0b3d2e", fontSize: 30 }}>Все записи</h1>
        {user && (
          <span style={{ fontSize: 14, color: "#6b7280" }}>
            {user.email} · <b>{user.role}</b>
          </span>
        )}
      </div>

      {!user && (
        <div
          style={{
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: 12,
            padding: 20,
            marginTop: 16,
          }}
        >
          <p style={{ margin: 0 }}>
            Войдите, чтобы увидеть свои записи.{" "}
            <Link to="/login" style={{ color: "#0b3d2e", fontWeight: 700 }}>
              Вход
            </Link>
          </p>
        </div>
      )}

      {loading && <p style={{ color: "#6b7280" }}>Загрузка...</p>}
      {error && (
        <div
          style={{
            background: "#fef2f2",
            border: "1px solid #fecaca",
            color: "#b91c1c",
            borderRadius: 10,
            padding: "10px 14px",
            marginBottom: 12,
          }}
        >
          {error}
        </div>
      )}

      {!loading && user && bookings.length === 0 && (
        <p style={{ color: "#6b7280", marginTop: 16 }}>Записей пока нет.</p>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 16 }}>
        {bookings.map((booking) => {
          const cancelled = booking.status === "CANCELLED";
          return (
            <div
              key={booking.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
                background: cancelled ? "#f9fafb" : "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: 14,
                padding: "18px 20px",
                boxShadow: cancelled ? "none" : "0 4px 14px rgba(11,61,46,0.06)",
                opacity: cancelled ? 0.65 : 1,
              }}
            >
              <div>
                <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#111827" }}>
                  {new Date(booking.startsAt).toLocaleString("ru-RU", {
                    dateStyle: "long",
                    timeStyle: "short",
                  })}
                </p>
                <p style={{ margin: "6px 0 0", color: "#4b5563", fontSize: 14 }}>
                  Клиент: <b>{booking.clientName}</b>
                </p>
                {(booking.orgName || booking.serviceName || booking.masterName) && (
                  <p style={{ margin: "4px 0 0", color: "#6b7280", fontSize: 13 }}>
                    {booking.orgName} • {booking.serviceName} • {booking.masterName}
                  </p>
                )}
                <span
                  style={{
                    display: "inline-block",
                    marginTop: 8,
                    padding: "3px 10px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                    color: cancelled ? "#b91c1c" : "#0b3d2e",
                    background: cancelled ? "#fee2e2" : "#dcfce7",
                  }}
                >
                  {booking.status}
                </span>
              </div>

              {booking.status === "CONFIRMED" && (
                <button
                  onClick={() => handleCancel(booking.id)}
                  style={{
                    background: "#ef4444",
                    color: "#fff",
                    border: "none",
                    padding: "10px 18px",
                    borderRadius: 10,
                    cursor: "pointer",
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                  }}
                >
                  Отменить
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
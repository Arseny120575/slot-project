import { useState } from "react";
import { getSlots, createBooking, cancelBooking } from './bookingApi';
import './booking.css'; // (создадим стили ниже)

export default function BookingPanel({ orgId, serviceId, masterId, serviceName, masterName }) {
  const [slots, setSlots] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [selectedSlotId, setSelectedSlotId] = useState(null);
  const [clientName, setClientName] = useState("");
  const [bookingResult, setBookingResult] = useState(null);

  const user = JSON.parse(sessionStorage.getItem("user") || "null");
  const canBook = user?.role === "CLIENT";

  // Загрузка слотов
  const handleLoadSlots = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getSlots(orgId, masterId, serviceId);
      setSlots(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Создание записи
  const handleBook = async () => {
    if (!clientName.trim()) return alert('Введите ваше имя');
    if (!selectedSlotId) return alert('Выберите время');

    setLoading(true);
    setError(null);
    try {
      const result = await createBooking({
        orgId, serviceId, masterId, slotId: selectedSlotId, clientName: clientName.trim()
      });
      setBookingResult(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Отмена записи
  const handleCancel = async () => {
    setLoading(true);
    try {
      const result = await cancelBooking(bookingResult.id);
      setBookingResult(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Отрисовка
  if (bookingResult && bookingResult.status === "CONFIRMED") {
    return (
      <div className="booking-success">
        <h3>Вы успешно записаны!</h3>
        <p>Статус: <b>{bookingResult.status}</b></p>
        <p>Клиент: {bookingResult.clientName}</p>
        <button className="btn-cancel" onClick={handleCancel} disabled={loading}>
          Отменить запись
        </button>
      </div>
    );
  }

  if (bookingResult && bookingResult.status === "CANCELLED") {
    return (
      <div className="booking-cancelled">
        <p>Запись отменена. Время снова доступно.</p>
        <button className="btn-primary" onClick={() => { setBookingResult(null); setSlots(null); }}>
          Записаться заново
        </button>
      </div>
    );
  }

  return (
    <div className="booking-panel">
      <p className="booking-subtitle">
        {serviceName} • {masterName}
      </p>

      {error && <p className="booking-error">Ошибка: {error}</p>}

      {!slots ? (
        <div>
          <p className="text-muted">Дата и время станут доступны после выбора.</p>
          <button className="btn-primary" onClick={handleLoadSlots} disabled={loading}>
            {loading ? 'Загрузка...' : 'Выбрать время'}
          </button>
        </div>
      ) : (
        <div>
          <p className="text-muted">🗓️ Выберите время на завтра (МСК):</p>
          <div className="slots-grid">
            {slots.length === 0 ? (
              <p>Нет свободных слотов на ближайшие дни.</p>
            ) : (
              slots.map(slot => {
                const time = new Date(slot.startsAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
                return (
                  <button
                    key={slot.id}
                    className={`slot-btn ${selectedSlotId === slot.id ? 'selected' : ''}`}
                    onClick={() => setSelectedSlotId(slot.id)}
                  >
                    {time}
                  </button>
                );
              })
            )}
          </div>

          {slots.length > 0 && (
            <div className="booking-form">
              <input
                type="text"
                placeholder="Ваше имя"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
              />
              {canBook ? (
                <button className="btn-primary" onClick={handleBook} disabled={loading || !selectedSlotId}>
                  {loading ? "Отправка..." : "Подтвердить запись"}
                </button>
              ) : (
                <p className="text-muted">Войдите как клиент, чтобы записаться</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
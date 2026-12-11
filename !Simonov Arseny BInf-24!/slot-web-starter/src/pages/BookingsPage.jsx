import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllBookings, cancelBooking } from '../modules/booking/bookingApi';

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadBookings = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllBookings();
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
    if (!window.confirm('Вы уверены, что хотите удалить запись?')) return;
    try {
      await cancelBooking(id);
      loadBookings(); 
    } catch (err) {
      alert('Ошибка при удалении: ' + err.message);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <Link to="/" style={{ color: '#2563eb', textDecoration: 'none', marginBottom: '20px', display: 'inline-block' }}>
        ← Назад в каталог
      </Link>
      
      <h1>Все записи</h1>
      
      {loading && <p>Загрузка...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && bookings.length === 0 && <p>Записей пока нет.</p>}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {bookings.map(booking => (
          <div key={booking.id} style={{
            border: '1px solid #e5e7eb', 
            borderRadius: '8px', 
            padding: '15px',
            background: booking.status === 'CANCELLED' ? '#f3f4f6' : '#fff',
            opacity: booking.status === 'CANCELLED' ? 0.6 : 1,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <p style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>
                {new Date(booking.startsAt).toLocaleString('ru-RU', { dateStyle: 'long', timeStyle: 'short' })}
              </p>
              <p style={{ margin: '5px 0', color: '#4b5563' }}>
                Клиент: <b>{booking.clientName}</b>
              </p>
              <p style={{ margin: '5px 0', fontSize: '14px', color: '#6b7280' }}>
                {booking.orgName} • {booking.serviceName} • {booking.masterName}
              </p>
              <p style={{ margin: '5px 0', fontSize: '12px', fontWeight: 'bold', color: booking.status === 'CONFIRMED' ? '#10b981' : '#ef4444' }}>
                Статус: {booking.status}
              </p>
            </div>
            
            {booking.status === 'CONFIRMED' && (
              <button 
                onClick={() => handleCancel(booking.id)}
                style={{
                  background: '#ef4444', color: 'white', border: 'none',
                  padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold'
                }}
              >
                Удалить
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
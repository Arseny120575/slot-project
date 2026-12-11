import { getJson, postJson } from '../../api/http';

export async function getSlots(orgId, masterId, serviceId) {
  // GET запрос из задания (с префиксом /api)
  return getJson(`/api/organizations/${orgId}/masters/${masterId}/slots?serviceId=${serviceId}`);
}

export async function createBooking(data) {
  // POST запрос из задания (и тут)
  return postJson('/api/bookings', data);
}

export async function cancelBooking(id) {
  // POST запрос отмены (тут тож)
  return postJson(`/api/bookings/${id}/cancel`, {});
}

// Получение всех записей для теста
export async function getAllBookings() {
  return getJson('/api/bookings');
}
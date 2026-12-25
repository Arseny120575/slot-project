import { getJson, postJson } from "../../api/http";

export async function getSlots(orgId, masterId, serviceId) {
  // GET запрос из задания (с префиксом /api)
  return getJson(`/api/organizations/${orgId}/masters/${masterId}/slots?serviceId=${serviceId}`);
}

export async function createBooking(data) {
  // POST запрос из задания (с префиксом /api)
  return postJson(`/api/bookings`, data);
}

export async function cancelBooking(id) {
  // POST запрос отмены (тут ток)
  return postJson(`/api/bookings/${id}/cancel`, {});
}

// Получение всех записей для теста
export async function getAllBookings() {
  return getJson("/api/bookings");
}

// НОВОЕ: вход
export async function login(email, password) {
  return postJson("/api/auth/login", { email, password });
}

// НОВОЕ: свои записи (CLIENT)
export async function getMyBookings() {
  return getJson("/api/bookings/my");
}

// НОВОЕ: записи организации (ORG_ADMIN)
export async function getOrganizationBookings() {
  return getJson("/api/bookings/organization");
}
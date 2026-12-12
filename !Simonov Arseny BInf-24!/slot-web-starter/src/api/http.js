const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');

export async function getJson(path, signal) {
  const response = await fetch(`${API_URL}${path}`, { signal });

  //универсальный кроме ошибок на 2...
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const error = new Error(body.message || `Ошибка HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

export async function postJson(path, data) {
  const response = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const error = new Error(body.message || `Ошибка HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}
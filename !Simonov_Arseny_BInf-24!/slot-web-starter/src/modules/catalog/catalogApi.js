import { getJson } from '../../api/http.js';

export function getOrganizations(city, signal) {
  const query = city ? `?${new URLSearchParams({ city })}` : '';
  return getJson(`/api/organizations${query}`, signal);
}

export function getOrganization(id, signal) {
  return getJson(`/api/organizations/${encodeURIComponent(id)}`, signal);
}

export function getServices(id, signal) {
  return getJson(`/api/organizations/${encodeURIComponent(id)}/services`, signal);
}

export function getMasters(id, serviceId, signal) {
  const query = new URLSearchParams({ serviceId });
  return getJson(`/api/organizations/${encodeURIComponent(id)}/masters?${query}`, signal);
}

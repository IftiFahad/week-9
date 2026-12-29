const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

async function fetchJson(path, signal) {
  const response = await fetch(`${API_BASE_URL}${path}`, { signal });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${path}`);
  }
  return response.json();
}

export function fetchNotices(signal) {
  return fetchJson('/notices', signal);
}

export function fetchEvents(signal) {
  return fetchJson('/events', signal);
}

export { API_BASE_URL };

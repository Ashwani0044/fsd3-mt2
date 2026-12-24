const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000"
).replace(/\/$/, "");

async function readResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}.`);
  }
  return data;
}

export async function getEvents(search = "", options = {}) {
  const query = search.trim()
    ? `?search=${encodeURIComponent(search.trim())}`
    : "";
  const response = await fetch(`${API_BASE_URL}/api/events${query}`, {
    signal: options.signal,
  });
  return readResponse(response);
}

export async function createEvent(eventData) {
  const response = await fetch(`${API_BASE_URL}/api/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(eventData),
  });
  return readResponse(response);
}

export async function deleteEvent(eventId) {
  const response = await fetch(`${API_BASE_URL}/api/events/${eventId}`, {
    method: "DELETE",
  });
  return readResponse(response);
}

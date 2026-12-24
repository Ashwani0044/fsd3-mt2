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

export async function getRegistrations() {
  const response = await fetch(`${API_BASE_URL}/api/registrations`);
  return readResponse(response);
}

export async function createRegistration(registrationData) {
  const response = await fetch(`${API_BASE_URL}/api/registrations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(registrationData),
  });
  return readResponse(response);
}

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.message || "API request failed.");
    error.response = { data };
    throw error;
  }

  return { data };
}

export function getProjects() {
  return request("/projects");
}

export function createContactMessage(payload) {
  return request("/contacts", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}


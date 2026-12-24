
const defaultApiUrl = import.meta.env.PROD
  ? "https://midad-api-tafk.onrender.com"
  : "http://localhost:5000";

export const API_URL = (
  import.meta.env.VITE_API_URL || defaultApiUrl
).replace(/\/$/, "");

export async function apiRequest(path, options = {}) {
  const { headers: customHeaders, ...fetchOptions } = options;

  const response = await fetch(`${API_URL}${path}`, {
    credentials: "include",
    ...fetchOptions,
    headers: {
      ...(fetchOptions.body
        ? { "Content-Type": "application/json" }
        : {}),
      ...customHeaders
    }
  });

  let data = {};

  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    throw new Error(
      data.message || `Request failed: ${response.status}`
    );
  }

  return data;
}

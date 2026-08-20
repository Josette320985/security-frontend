const API_BASE_URL = "http://localhost:3000";
const API_KEY = "my-secret-api-key-123";

const responseDisplay = document.getElementById("responseDisplay");
const getBtn = document.getElementById("getBtn");
const postBtn = document.getElementById("postBtn");

/**
 * Writes formatted text to the response display area.
 * @param {string} text - Content to show in the response panel.
 */
function showResponse(text) {
  responseDisplay.textContent = text;
}

/**
 * Builds default headers for protected API requests.
 * @returns {HeadersInit}
 */
function getAuthHeaders() {
  return {
    "x-api-key": API_KEY,
    "Content-Type": "application/json",
  };
}

/**
 * Sends a request to the API and returns parsed JSON or an error object.
 * @param {string} url - Full request URL.
 * @param {RequestInit} options - Fetch options (method, headers, body, etc.).
 * @returns {Promise<object>}
 */
async function apiRequest(url, options) {
  try {
    const response = await fetch(url, options);
    const data = await response.json();

    if (!response.ok) {
      return {
        error: `HTTP ${response.status}: ${data.error || response.statusText}`,
        status: response.status,
        body: data,
      };
    }

    return data;
  } catch (error) {
    return {
      error: `Network error: ${error.message}`,
    };
  }
}

/**
 * Formats a result object as pretty-printed JSON for display.
 * @param {object} result - API response or error object.
 * @returns {string}
 */
function formatResult(result) {
  return JSON.stringify(result, null, 2);
}

/** Fetches protected data via GET /api/data. */
async function handleGetProtectedData() {
  showResponse("Loading...");

  const result = await apiRequest(`${API_BASE_URL}/api/data`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  showResponse(formatResult(result));
}

/** Sends a POST request to /api/data. */
async function handlePostRequest() {
  showResponse("Sending POST request...");

  const result = await apiRequest(`${API_BASE_URL}/api/data`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ source: "frontend", action: "test-post" }),
  });

  showResponse(formatResult(result));
}

getBtn.addEventListener("click", handleGetProtectedData);
postBtn.addEventListener("click", handlePostRequest);

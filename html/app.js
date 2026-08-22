// app.js - Frontend for Security Exercise (with Nginx proxy)
// The API key is now added by Nginx, not by the frontend.

const getBtn = document.getElementById('getBtn');
const postBtn = document.getElementById('postBtn');
const responseDisplay = document.getElementById('responseDisplay');

// Helper to display response
const displayResponse = (data) => {
  if (typeof data === 'object') {
    responseDisplay.textContent = JSON.stringify(data, null, 2);
  } else {
    responseDisplay.textContent = data;
  }
};

// Fetch options WITHOUT x-api-key header
const getFetchOptions = (method, body = null) => {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };
  if (body) {
    options.body = JSON.stringify(body);
  }
  return options;
};

// GET protected data
const getProtectedData = async () => {
  try {
    // Use relative path - Nginx will proxy to backend
    const response = await fetch('/api/data', getFetchOptions('GET'));
    const data = await response.json();
    if (!response.ok) {
      displayResponse(`Error ${response.status}: ${data.error || 'Something went wrong'}`);
      return;
    }
    displayResponse(data);
  } catch (error) {
    displayResponse(`Network error: ${error.message}`);
  }
};

// POST protected data
const postProtectedData = async () => {
  try {
    const response = await fetch('/api/data', getFetchOptions('POST', { sample: 'data' }));
    const data = await response.json();
    if (!response.ok) {
      displayResponse(`Error ${response.status}: ${data.error || 'Something went wrong'}`);
      return;
    }
    displayResponse(data);
  } catch (error) {
    displayResponse(`Network error: ${error.message}`);
  }
};

// Attach events
getBtn.addEventListener('click', getProtectedData);
postBtn.addEventListener('click', postProtectedData);
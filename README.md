# Frontend for API Key Anti-Pattern Exercise

This frontend consumes the backend API and demonstrates the anti-pattern of hardcoding an API key in client-side code.

## Requirements

The backend must be running at `http://localhost:3000`.

Start the API from the `security-api` directory before using this frontend:

```bash
python app.py
```

## Instructions

1. Ensure the backend is running (see Requirements above).
2. Open `index.html` in a browser, or use Live Server (or another local development server) to serve the project folder.

## Project Structure

| File         | Purpose                                      |
| ------------ | -------------------------------------------- |
| `index.html` | Page layout and UI elements                  |
| `styles.css` | Styling for the frontend                     |
| `app.js`     | API requests and response handling           |

## Security Note

The API key is hardcoded in `app.js` — this is an anti-pattern and should not be used in production. Any user can view the source code or network requests and extract the key. In a real application, API keys should be kept on the server and never exposed to the client.

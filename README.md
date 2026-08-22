Security Frontend – API Key Authentication Anti-Pattern

## Project Description

This repository contains the frontend for the exercise on the API Key Authentication Anti-Pattern. The goal is to demonstrate why it is not secure to send a static API key directly from browser code.

In this project, the frontend (HTML, CSS, JavaScript) is served through an Nginx server running inside a Docker container. Nginx acts as a reverse proxy, automatically adding the x-api-key header to all requests directed to the backend. This way, the secret key is never exposed in the frontend code.

## Architecture

Browser (Client)

   │  

   │ (Requests /api/data from Nginx)  

   ▼

+------------------+

|    Nginx (Docker) |

|

1. Serves index.html|

|

1. Reverse Proxy   |

|

1. Adds header     |

|    x-api-key       |

+------------------+

   │  

   │ (Forwards with API Key added)  

   ▼

+------------------+

| Backend (Flask)   |

| Port 3000         |

+------------------+

## Project Structure

security-frontend/

├── html/

│   ├── index.html

│   ├── styles.css

│   └── app.js

├── nginx.conf

├── entrypoint.sh

├── Dockerfile

├── docker-compose.yml

└── README.md  

## Prerequisites

- Docker and Docker Compose installed.
- Python 3 (for the backend) or the backend running at [http://localhost:3000](http://localhost:3000).



## Installation and Execution

1. Ensure the backend (Flask) is running on [http://localhost:3000](http://localhost:3000). From the backend folder:

**cd ../security-api**  
**python -m venv venv**  
**.\venv\Scripts\Activate.ps1 # On Windows**

**pip install -r requirements.txt**  
**python app.py**

1. Build and start the frontend container:

**docker-compose up --build**

1. Open your browser and go to:

[http://localhost:8080a](http://localhost:8080)
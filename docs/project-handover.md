# Project Handover

## 1. Project summary

Financial Metrics Dashboard is a full-stack application composed of a React + TypeScript frontend and a FastAPI backend.

The application's purpose is to present financial information through indicators, summaries and visualizations generated from financial movements.

The current implementation uses simulated financial data rather than a persistent production database.

---

## 2. Repository structure

The repository is divided mainly into two applications:

```text
.
├── frontend/
├── backend/
├── docker-compose.yml
├── AGENTS.md
├── README.md
└── README.es.md
```

### Frontend

The `frontend` directory contains the React application.

Important locations include:

```text
frontend/
├── src/
│   ├── components/
│   ├── lib/
│   ├── App.tsx
│   └── main.tsx
├── package.json
├── vite.config.ts
└── Dockerfile
```

Main responsibilities:

* Render the financial dashboard.
* Request financial information from the backend.
* Calculate and transform data for presentation.
* Display KPIs and charts.
* Handle loading and error states.

### Backend

The `backend` directory contains the FastAPI application.

Important locations include:

```text
backend/
├── app/
│   ├── main.py
│   ├── routes.py
│   └── __init__.py
├── tests/
├── requirements.txt
└── Dockerfile
```

Main responsibilities:

* Expose financial API endpoints.
* Generate the current mock financial data.
* Filter financial movements.
* Calculate summaries and comparisons.
* Generate financial alerts.

---

## 3. Frontend entry points

The main frontend entry point is:

```text
frontend/src/main.tsx
```

The main application component is:

```text
frontend/src/App.tsx
```

The frontend is built using React and TypeScript with Vite.

The application requests financial data from backend endpoints under `/api`.

---

## 4. Backend entry points

The FastAPI application is created in:

```text
backend/app/main.py
```

The main financial API logic and routes are located in:

```text
backend/app/routes.py
```

This file currently contains several responsibilities, including:

* Pydantic models.
* Financial movement generation.
* Filtering functions.
* Aggregation logic.
* Financial calculations.
* API routes.

---

## 5. Frontend-backend communication

During local development the frontend uses the Vite proxy for requests beginning with:

```text
/api
```

Vite redirects these requests to the backend service.

When Docker Compose is used, the backend is available internally as:

```text
http://backend:8000
```

This allows the frontend to communicate with the backend without hardcoding localhost URLs inside application components.

An alternative backend URL can be configured using:

```text
VITE_API_BASE_URL
```

---

## 6. Current data source

The application currently does not use persistent financial data.

Financial movements are generated inside the backend using mock data.

The generated data uses a fixed random seed, which makes the dataset deterministic and useful for development and automated testing.

This behavior should be considered part of the current prototype implementation and not a production persistence strategy.

---

## 7. Testing

The backend includes automated tests using pytest.

Tests are located in:

```text
backend/tests/
```

The test suite validates API behavior including filtering and expected response structures.

The frontend also includes Vitest in its development tooling.

---

## 8. Local development

The full application can be started using:

```bash
docker compose up --build
```

Available services:

```text
Frontend:
http://localhost:5173

Backend:
http://localhost:8000

FastAPI documentation:
http://localhost:8000/docs
```

---

# AI Summary Validation

The initial project summary was generated with AI assistance and then manually compared against the repository source code.

The following statements were verified directly against the project.

## React + TypeScript frontend

Confirmed through:

```text
frontend/package.json
frontend/src/main.tsx
frontend/src/App.tsx
```

The project uses React, TypeScript and Vite.

## FastAPI backend

Confirmed through:

```text
backend/app/main.py
```

The backend application is created using FastAPI.

## Financial API routes

Confirmed through:

```text
backend/app/routes.py
```

The backend exposes endpoints for financial movements, summaries, comparisons and other financial metrics.

## Frontend API consumption

Confirmed through:

```text
frontend/src/App.tsx
```

The frontend retrieves financial information through `/api` endpoints.

## Development proxy

Confirmed through:

```text
frontend/vite.config.ts
```

Vite proxies `/api` requests to the backend service during development.

## Mock financial data

Confirmed through:

```text
backend/app/routes.py
```

The application currently generates deterministic mock financial movements instead of retrieving them from persistent storage.

## Automated backend tests

Confirmed through:

```text
backend/tests/
```

The repository includes automated backend tests that verify endpoint behavior.

---

# Conclusion

The AI-generated project summary is consistent with the inspected repository.

The application is currently a full-stack financial dashboard prototype with:

* React + TypeScript frontend.
* FastAPI backend.
* Deterministic mock financial data.
* Automated backend tests.
* Docker-based local development.
* Vite proxy communication between frontend and backend.

The main maintainability concern identified during the handover is that several backend responsibilities are currently concentrated in `backend/app/routes.py`.

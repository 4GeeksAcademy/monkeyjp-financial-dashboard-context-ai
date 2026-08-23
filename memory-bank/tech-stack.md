# Technology Stack

## Frontend

The frontend is located under:

```text
frontend/
```

Main technologies include:

* React.
* TypeScript.
* Vite.
* Recharts.
* Tailwind CSS.
* Lucide React.
* ESLint.
* Vitest.

### Entry point

```text
frontend/src/main.tsx
```

### Main application

```text
frontend/src/App.tsx
```

### Reusable UI components

```text
frontend/src/components/
```

### Financial utilities

```text
frontend/src/lib/
```

### Development configuration

```text
frontend/vite.config.ts
```

The Vite development server proxies requests beginning with `/api` to
the backend service.

The backend URL can also be configured using:

```text
VITE_API_BASE_URL
```

---

# Backend

The backend is located under:

```text
backend/
```

Main technologies include:

* Python.
* FastAPI.
* Pydantic.
* pytest.

### Application entry point

```text
backend/app/main.py
```

### API and current financial domain logic

```text
backend/app/routes.py
```

### Automated tests

```text
backend/tests/
```

---

# Development infrastructure

The project uses Docker and Docker Compose for local development.

The complete environment can be started with:

```bash
docker compose up --build
```

Services are exposed through:

```text
Frontend:
http://localhost:5173

Backend:
http://localhost:8000

FastAPI documentation:
http://localhost:8000/docs
```

Docker Compose provides the frontend and backend services required by the
application.

---

# Frontend/backend communication

Frontend requests use paths under:

```text
/api
```

During local Docker development, Vite redirects these requests to:

```text
http://backend:8000
```

This prevents React components from depending directly on a localhost
backend URL.

---

# Testing and validation

Backend automated tests are implemented using pytest.

Frontend tooling includes Vitest.

Frontend changes should also be validated using the existing linting and
build scripts.

# Current Project Status

## Implemented

### Backend

The project currently includes:

* FastAPI application.
* Financial metrics API.
* Financial movement generation.
* Date filtering.
* Operation filtering.
* Category filtering.
* B2B and B2C financial information.
* Aggregation functionality.
* Financial summaries.
* Comparisons.
* Financial alerts.
* Deterministic mock financial data.
* Automated backend tests.

---

## Frontend

The frontend currently includes:

* React application.
* TypeScript.
* Financial dashboard.
* Backend data retrieval.
* Financial KPI presentation.
* Financial charts.
* Reusable dashboard components.
* Reusable financial-processing utilities.
* Loading and error handling.
* Vite development proxy.

---

## Tooling

Development tooling currently includes:

* Docker.
* Docker Compose.
* Vite.
* TypeScript.
* ESLint.
* Vitest.
* pytest.

---

# Known gaps and risks

## No persistent data source

The backend currently uses generated financial movements.

There is no production database or other persistent financial storage.

If persistence is introduced, data access should be separated from API
route handlers.

---

## Backend responsibilities are concentrated

`backend/app/routes.py` currently contains several different
responsibilities.

These include:

* API definitions.
* Pydantic models.
* Mock data generation.
* Filtering.
* Aggregation.
* Financial calculations.

This is manageable at the current project size but can become difficult
to maintain if the backend grows.

---

## Permissive CORS configuration

The backend currently has permissive CORS settings suitable for local
development.

Production deployment should use explicit allowed origins.

---

## Monetary precision

The current application represents financial amounts using
floating-point numbers.

Production monetary values should evaluate using decimal-safe data
types.

---

## Frontend API organization

Current API access is located close to the main React application.

If the number of backend interactions grows, introducing a dedicated API
service module would improve maintainability.

---

# Recommended next priorities

1. Preserve and extend automated tests when behavior changes.
2. Keep documentation synchronized with the real implementation.
3. Introduce a dedicated data-access layer if persistent storage is
   added.
4. Separate backend responsibilities as complexity increases.
5. Configure CORS per environment before production deployment.
6. Use decimal-safe monetary representations for production financial
   operations.
7. Extract frontend API communication if the number of backend
   interactions increases.

---

# Current maintenance guidance

Future contributors should consult:

```text
docs/project-handover.md
docs/engineering-analysis.md
.agents/rules/
memory-bank/
```

before making significant repository changes.

The repository rules describe the engineering conventions that should be
preserved when modifying the current implementation.

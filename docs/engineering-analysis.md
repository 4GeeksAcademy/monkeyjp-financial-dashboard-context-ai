# Engineering Practices Analysis

## Purpose

This document records engineering practices identified during repository inspection.

The analysis separates practices that should be preserved from risks or weaknesses that should be addressed through explicit repository rules.

The findings are based on the current implementation rather than hypothetical future architecture.

---

# Good Practices

## 1. Clear frontend and backend separation

### Category

Architecture

### Evidence

The repository separates both applications into:

```text
frontend/
backend/
```

### Why it is useful

This makes responsibilities easier to understand and allows frontend and backend dependencies and tooling to evolve independently.

### Recommendation

Preserve this separation.

---

## 2. TypeScript is used in the frontend

### Category

Type safety

### Evidence

The frontend contains TypeScript files such as:

```text
frontend/src/App.tsx
frontend/src/main.tsx
```

and TypeScript configuration in the frontend project.

### Why it is useful

TypeScript provides compile-time validation and makes the structure of application data easier to understand.

### Recommendation

Continue using explicit types and avoid unnecessary `any`.

---

## 3. FastAPI and Pydantic provide explicit backend contracts

### Category

API design / Type safety

### Evidence

Backend API definitions are located in:

```text
backend/app/routes.py
```

The implementation uses typed request and response structures.

Domain values with a limited set of valid options are represented using constrained types.

### Why it is useful

This improves validation and makes the generated FastAPI documentation more reliable.

### Recommendation

Continue defining explicit request and response models for new endpoints.

---

## 4. Automated backend tests exist

### Category

Testing

### Evidence

```text
backend/tests/
```

contains automated tests for backend behavior.

### Why it is useful

Tests reduce the probability of introducing regressions when filtering, aggregation or API behavior changes.

### Recommendation

New endpoints and financial calculations should include corresponding tests.

---

## 5. Mock data generation is deterministic

### Category

Testing / Reproducibility

### Evidence

Financial movements are generated using a fixed random seed in the backend.

### Why it is useful

The same dataset can be reproduced consistently between executions.

This is especially useful for tests and development.

### Recommendation

Keep generated test or development data deterministic.

---

## 6. Frontend financial calculations are separated into utility code

### Category

Architecture

### Evidence

Reusable financial logic exists under:

```text
frontend/src/lib/
```

### Why it is useful

Financial calculations can be reused without duplicating logic across UI components.

### Recommendation

Keep reusable domain calculations outside presentation components.

---

## 7. Vite development proxy is configured

### Category

Developer Experience

### Evidence

```text
frontend/vite.config.ts
```

contains configuration for `/api`.

### Why it is useful

Frontend components do not need to hardcode the local backend URL.

### Recommendation

Continue using centralized API configuration.

---

# Risks and Bad Practices

## 1. Backend routes file has multiple responsibilities

### Category

Architecture

### Evidence

```text
backend/app/routes.py
```

currently contains:

* API routes.
* Data models.
* Mock data generation.
* Filtering.
* Aggregation.
* Financial calculations.

### Risk

As the project grows, this file can become difficult to maintain and test.

Changes to one responsibility may affect unrelated behavior.

### Proposed rule

Route handlers should remain focused on HTTP concerns.

Reusable domain logic and data access should be kept in separate functions or modules when complexity grows.

---

## 2. CORS configuration is overly permissive

### Category

Security / Configuration

### Evidence

The FastAPI configuration allows broad CORS access.

### Risk

A permissive configuration may be acceptable for local development but is not appropriate as a default production configuration.

### Proposed rule

Production environments must use an explicit list of allowed origins.

---

## 3. Financial data is generated directly from route-layer code

### Category

Architecture / Data access

### Evidence

Backend endpoints obtain financial movements from the current mock-data generator.

### Risk

The HTTP layer is coupled to the current source of financial data.

Replacing mock data with a database may require unnecessary modifications to route handlers.

### Proposed rule

Data sources should be isolated behind reusable functions or a repository/service layer when persistent storage is introduced.

---

## 4. Monetary values use floating-point numbers

### Category

Data modelling

### Evidence

Financial amounts are represented using floating-point values.

### Risk

Floating-point arithmetic can introduce precision errors when used for real monetary calculations.

### Proposed rule

Production monetary data should use decimal-safe representations such as Python `Decimal`.

---

## 5. Frontend API fetching is close to the main application component

### Category

Frontend architecture

### Evidence

API retrieval logic exists in:

```text
frontend/src/App.tsx
```

### Risk

As the number of API requests grows, the main application component may accumulate unrelated networking logic.

### Proposed rule

Reusable API access should be moved into dedicated service modules when additional endpoints are consumed.

---

## 6. Backend models are colocated with routes

### Category

Architecture

### Evidence

Backend models and route definitions are located in:

```text
backend/app/routes.py
```

### Risk

This increases coupling and may make the module harder to navigate as the API grows.

### Proposed rule

When model complexity increases, shared request and response schemas should be extracted into dedicated modules.

---

## 7. No persistent financial storage currently exists

### Category

Product / Architecture

### Evidence

The current financial information is generated from mock data.

### Risk

The application cannot currently preserve financial movements between executions.

### Proposed rule

Documentation must clearly distinguish mock/demo data from persistent production data.

---

## 8. Date input relationships require explicit validation

### Category

Validation

### Risk

Even when individual query parameters are valid dates, combinations such as a start date later than an end date may represent invalid business input.

### Proposed rule

Related API parameters must be validated together when their combination has domain constraints.

---

# Rules Derived From This Analysis

Based on these findings, repository rules should cover at least:

1. Frontend architecture and API access.
2. Backend API and domain separation.
3. Testing expectations.
4. Repository workflow and validation.
5. Financial data handling.

These rules will be implemented under:

```text
.agents/rules/
```

during the next phase.

# Rules Validation

The rules under `.agents/rules` were reviewed against realistic
maintenance tasks in the current repository.

## Frontend rule validation

The frontend rules apply when modifying files such as:

- `frontend/src/App.tsx`
- `frontend/src/components/`
- `frontend/src/lib/`

For example, if a new backend endpoint needs to be consumed by several
components, the rules discourage duplicating `fetch` calls and recommend
extracting reusable API access logic.

The rules also preserve the current separation of reusable financial
calculations under `frontend/src/lib`.

## Backend rule validation

The backend rules apply directly to the current structure under:

`backend/app/`

The current `routes.py` file already contains API routes, models,
financial calculations and data-generation logic.

The rules provide guidance for avoiding further concentration of
responsibilities as the application grows.

They also preserve the use of explicit Python types, Pydantic models and
constrained domain values.

## Testing rule validation

The repository already contains backend tests under:

`backend/tests/`

The testing rules apply when modifying existing filters, financial
calculations or API endpoints.

For example, adding a new filter to `/api/metrics` should include tests
for both successful filtering and invalid inputs when applicable.

The deterministic-data rule also matches the existing use of a fixed
seed for mock financial data.

## Repository workflow validation

The workflow rules apply to changes that affect both frontend and
backend communication.

For example, modifying the API base URL, the Vite proxy or an API route
should be validated by running the application through Docker Compose
and checking that the frontend can still retrieve financial data.

## Refinement

Generic rules such as:

- "write clean code";
- "use good naming";
- "follow best practices";

were intentionally avoided because they do not provide enough context
to guide an AI assistant working specifically in this repository.

The final rules reference actual directories, tools and architectural
patterns present in the project.
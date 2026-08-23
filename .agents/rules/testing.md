# Testing Rules

Scope:

- `backend/tests/**/*.py`
- `frontend/**/*.{test,spec}.{ts,tsx}`

## Backend changes

Every change to financial filtering, aggregation or calculation logic
must include or update automated tests.

Every new backend endpoint should test:

- successful responses;
- expected response structure;
- relevant filtering or business behavior;
- invalid input when applicable.

## Determinism

Tests must remain deterministic.

When generated data is used in tests or development fixtures, preserve a
fixed seed or another reproducible mechanism.

## Test quality

Tests should validate observable behavior instead of internal
implementation details.

Do not make tests depend on execution order.

## Frontend changes

Reusable financial calculation logic added to the frontend should have
tests when practical.

Before completing frontend work run:

```bash
npm run test
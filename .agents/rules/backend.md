# Backend Engineering Rules

Scope:

`backend/**/*.py`

## Route responsibilities

FastAPI route handlers should focus on HTTP concerns.

Reusable financial calculations, filtering and aggregation logic should
be implemented in reusable functions rather than duplicated between
endpoints.

When backend complexity grows, separate route, domain and data-access
responsibilities instead of adding all new logic to `routes.py`.

## Type safety

New backend functions must use Python type hints.

New API request and response structures must use explicit Pydantic
models when appropriate.

When the domain accepts only a fixed set of values, use constrained
types such as `Literal` or `Enum`.

## Financial values

Do not introduce additional floating-point representations for
persistent production monetary values.

Use decimal-safe representations such as Python `Decimal` when
production financial storage or calculations are introduced.

## Data sources

Do not create new mock datasets directly inside route handlers.

Data generation or persistent data access should be isolated so that
the source can be replaced without rewriting the HTTP layer.

## CORS

Do not expand permissive CORS configuration.

Production environments must use an explicit allowlist of permitted
origins.

## Validation

Validate relationships between parameters when they have business
constraints.

For example, a date range must not silently accept an invalid
relationship between start and end dates.
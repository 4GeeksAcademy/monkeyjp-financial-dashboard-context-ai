# Repository Workflow Rules

Scope:

Entire repository.

## Focused changes

Do not modify unrelated frontend or backend code while performing
documentation or maintenance tasks.

Each commit should represent one logical change.

## Repository hygiene

Do not commit generated dependency directories such as:

`node_modules/`

Do not commit local environment files containing secrets.

## Integration validation

Use Docker Compose when validating changes that affect frontend and
backend integration.

For API communication changes verify that:

1. The backend starts correctly.
2. The frontend starts correctly.
3. The backend health endpoint responds.
4. `/api/metrics` returns financial data.
5. The frontend can retrieve financial information through the
   configured API mechanism.

## Documentation

Documentation must describe the implementation that actually exists in
the repository.

Do not describe planned databases, services, authentication systems or
other architecture as if they were already implemented.

## Maintenance

Preserve existing useful project conventions unless there is a concrete
technical reason to change them.

Prefer small improvements over unrelated large refactors.
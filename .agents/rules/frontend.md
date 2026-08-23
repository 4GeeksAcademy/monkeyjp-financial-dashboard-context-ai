# Frontend Engineering Rules

Scope:

`frontend/**/*.{ts,tsx}`

## API access

Do not hardcode backend origins inside React components.

Use the existing `VITE_API_BASE_URL` configuration or the `/api`
development proxy.

If multiple components require the same backend interaction, extract the
request into reusable frontend service code.

## Type safety

Do not introduce `any` unless required by an external dependency and the
reason is documented.

API response structures must have explicit TypeScript types.

## Financial calculations

Reusable financial calculations must remain outside presentation
components.

Prefer utilities under:

`frontend/src/lib/`

instead of duplicating calculations inside React components.

## Components

Reusable dashboard presentation should remain under:

`frontend/src/components/`

Avoid placing unrelated business, networking or presentation logic
inside `App.tsx`.

## Error handling

API requests must handle unsuccessful responses and must not assume that
every HTTP response contains valid financial data.

## Validation

Before completing frontend changes run the available project checks,
including:

```bash
npm run lint
npm run test
npm run build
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


## Agent Skills Session

### Skills applied

- accessibility
- vercel-react-best-practices
- seo
- custom financial-dashboard-data

### Accessibility improvements

- Added skip navigation.
- Added live-region announcements.
- Improved error semantics.
- Added focus-visible styles.
- Added reduced-motion support.
- Improved chart accessibility with summaries and tabular alternatives.
- Decorative icons are hidden from assistive technologies.

### React performance improvements

- Lazy-loaded chart components.
- Reduced initial JavaScript bundle from approximately 587 kB to 188 kB.
- Combined repeated KPI aggregation passes.
- Reused Intl.NumberFormat instances.

### SEO improvements

- Added a descriptive document title.
- Added a meta description.
- Normalized viewport metadata.
- Confirmed language and heading hierarchy were already correct.
- Did not add robots, sitemap, canonical, or structured data because indexing intent is not confirmed.

### Custom project skill

Created:

.skills/financial-dashboard-data/SKILL.md

The skill standardizes financial data presentation while preserving numeric data and business logic.

Applied improvements:

- Centralized currency formatting.
- Centralized percentage formatting.
- Removed manual currency and percent symbol concatenation.
- Added compact currency formatting for chart axes.
- Added formatter tests.

### Verification

- npm run build passes.
- npm run test passes with 7 tests.
- npx eslint src passes.
- Full npm run lint still reports two pre-existing errors in frontend/specs/api-types.ts.
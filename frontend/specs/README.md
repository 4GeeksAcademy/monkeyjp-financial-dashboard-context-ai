# Financial Dashboard Frontend Specifications

This directory contains the frontend specifications for three additions to the financial dashboard:

1. Dashboard date-range filtering.
2. Expense anomaly alerts.
3. B2B versus B2C income comparison.

The goal is to define the expected frontend contract before implementation.

The specification covers:

- API endpoints.
- API response types.
- Query parameters.
- Valid values and restrictions.
- Component responsibilities.
- Conditional rendering behavior.
- Important edge cases.

No React components, API service functions or backend modifications are included in this work.

---

# Files

## `api-types.ts`

Defines the TypeScript representations of API responses used by the three features.

Main types:

- `FacetsResponse`
- `AlertEntry`
- `AlertsResponse`
- `CategoryEntry`
- `TopCategoriesResponse`

Shared domain types are also defined for:

- Operation types.
- Business types.
- Categories.

---

## `param-types.ts`

Defines the query parameters sent to the API.

Main types:

- `DateRangeFilter`
- `AlertsParams`
- `TopCategoriesParams`

---

## `components.md`

Defines the frontend components required by each feature, including:

- Props.
- Rendering requirements.
- API dependencies.
- Loading states.
- Error states.
- Empty states.
- Validation rules.
- Shared filter behavior.

---

# Feature 1 — Dashboard Date Range Filter

## Purpose

Allow finance users to restrict dashboard information to a specific period.

## Available Date-Range Endpoint

```http
GET /api/metrics/facets
```

Response type:

```ts
FacetsResponse
```

The response contains:

```text
operation_types
business_types
categories
min_date
max_date
```

`min_date` and `max_date` define the complete available dataset range.

Dates are serialized by the API using:

```text
YYYY-MM-DD
```

---

## Metrics Filtering

The existing metrics endpoint supports:

```http
GET /api/metrics
```

Optional query parameters include:

```text
start_date
end_date
```

Both are optional.

### No Dates Supplied

Example:

```http
GET /api/metrics
```

The complete dataset is returned.

### Start Date Only

Example:

```http
GET /api/metrics?start_date=2025-01-01
```

Only movements occurring on or after the supplied date are included.

### End Date Only

Example:

```http
GET /api/metrics?end_date=2025-06-30
```

Only movements occurring on or before the supplied date are included.

### Complete Range

Example:

```http
GET /api/metrics?start_date=2025-01-01&end_date=2025-06-30
```

Both boundaries are inclusive.

---

## Date Validation

Frontend dates must use:

```text
YYYY-MM-DD
```

When both values are supplied:

```text
start_date <= end_date
```

must be true.

The UI should also keep values inside the dataset boundaries returned by the facets endpoint.

---

## Edge Cases

### Both Date Inputs Empty

Do not send either query parameter.

Display all available dashboard data.

### Start Date Only

Send only `start_date`.

The end date must not be automatically populated.

### End Date Only

Send only `end_date`.

The start date must not be automatically populated.

### Invalid Range

If the start date is later than the end date:

- Display a validation error.
- Do not issue a request using that invalid range.

---

# Feature 2 — Anomaly Alerts

## Purpose

Highlight periods where expenses increased significantly compared with recent historical values.

## Endpoint

```http
GET /api/metrics/alerts
```

Response type:

```ts
AlertsResponse
```

The API returns an array of:

```ts
AlertEntry
```

Each entry contains:

```text
period
outcome_total
baseline_average
increase_ratio
```

---

## Query Parameters

The relevant frontend parameters are represented by:

```ts
AlertsParams
```

### `threshold`

Ratio used to determine whether an outcome increase is anomalous.

Feature requirements:

```text
Minimum: 0.01
Maximum: 1.0
Default: 0.3
```

Examples:

```text
0.01 = 1%
0.30 = 30%
0.50 = 50%
1.00 = 100%
```

The frontend must reject values outside this range.

### `start_date`

Optional.

Format:

```text
YYYY-MM-DD
```

### `end_date`

Optional.

Format:

```text
YYYY-MM-DD
```

### `group_by`

The API supports:

```text
day
week
month
```

The endpoint defaults to:

```text
month
```

For this feature, monthly grouping can be used unless the product requirements are expanded later.

---

## Example Request

```http
GET /api/metrics/alerts?threshold=0.3
```

With date filtering:

```http
GET /api/metrics/alerts?threshold=0.3&start_date=2025-01-01&end_date=2025-06-30
```

---

## Table Mapping

| UI column | API property |
| --- | --- |
| Period | `period` |
| Recorded outcome | `outcome_total` |
| Previous three-period average | `baseline_average` |
| Percentage increase | `increase_ratio` |

`increase_ratio` must be converted from a ratio to a user-facing percentage.

For example:

```text
0.42 → 42%
```

---

## Edge Case: No Anomalies

The API may successfully return:

```json
[]
```

The alerts component must remain visible.

It must display an explicit empty state such as:

```text
No anomalies were detected for the selected threshold and date range.
```

The component must not simply disappear.

---

## Edge Case: Only One Date

The alerts endpoint supports each date boundary independently.

If only `start_date` exists, send only `start_date`.

If only `end_date` exists, send only `end_date`.

---

# Feature 3 — B2B vs B2C Income Comparison

## Purpose

Provide a dedicated view that compares income performance between the B2B and B2C business groups.

The page contains:

- One B2B section.
- One B2C section.
- A shared date filter.
- One chart comparing total B2B and B2C income.

---

## Available Groups and Categories

Use:

```http
GET /api/metrics/facets
```

The response exposes:

```text
business_types
categories
```

The backend currently supports:

```text
B2B
B2C
```

Available categories are:

```text
suppliers
sales
operational
administrative
others
```

The frontend should use API-provided facet values rather than maintaining an unrelated duplicate list for selectable values.

---

# Top Income Categories

## Endpoint

```http
GET /api/metrics/categories/top
```

Response type:

```ts
TopCategoriesResponse
```

The response is an array of:

```ts
CategoryEntry
```

Each entry contains:

```text
category
operation_type
total_amount
```

---

## B2B Request

```http
GET /api/metrics/categories/top?operation_type=income&limit=5&business_type=B2B
```

When dates are active:

```http
GET /api/metrics/categories/top?operation_type=income&limit=5&business_type=B2B&start_date=2025-01-01&end_date=2025-06-30
```

---

## B2C Request

```http
GET /api/metrics/categories/top?operation_type=income&limit=5&business_type=B2C
```

When dates are active:

```http
GET /api/metrics/categories/top?operation_type=income&limit=5&business_type=B2C&start_date=2025-01-01&end_date=2025-06-30
```

---

## Parameters

### `operation_type`

For this feature:

```text
income
```

The API also supports:

```text
outcome
```

but the B2B/B2C comparison defined by this specification is specifically an income comparison.

### `limit`

For this feature:

```text
5
```

The backend supports values from:

```text
1
```

through:

```text
20
```

### `business_type`

Required by this feature to identify the compared group.

Valid values:

```text
B2B
B2C
```

### `start_date`

Optional.

Format:

```text
YYYY-MM-DD
```

### `end_date`

Optional.

Format:

```text
YYYY-MM-DD
```

---

# Top-Category Table

Each B2B and B2C table displays:

| Column | Source |
| --- | --- |
| Category | `category` |
| Total income | `total_amount` |
| Percentage of group income | Derived frontend value |

The API does not return a `percentage` property.

The UI therefore calculates:

```text
percentage =
    category total income
    /
    total income for the corresponding business group
    × 100
```

The resulting value is a presentation value and must not be added to `CategoryEntry`, because it is not part of the API response contract.

---

# B2B Empty State

If the B2B top-category endpoint returns:

```json
[]
```

the B2B panel remains visible and displays:

```text
No B2B income categories are available for the selected date range.
```

The B2C panel must continue functioning normally.

---

# B2C Empty State

If the B2C top-category endpoint returns:

```json
[]
```

the B2C panel remains visible and displays:

```text
No B2C income categories are available for the selected date range.
```

The B2B panel must continue functioning normally.

---

# Both Groups Empty

If both groups return empty arrays:

- Both panels remain visible.
- Both panels show their corresponding empty-state messages.
- B2B total income is treated as `0`.
- B2C total income is treated as `0`.
- The comparison chart shows both groups consistently rather than disappearing.

---

# B2B vs B2C Comparison Chart

One chart is rendered underneath the two category panels.

It compares:

```text
B2B total income
vs
B2C total income
```

Both totals must represent the same active date range.

The chart must always maintain both business groups as comparison dimensions.

If one group has no data, its value is represented as zero rather than removing it from the chart.

---

# TypeScript Requirements

The specification uses strict TypeScript types.

Do not use:

```ts
any
```

Do not use generic:

```ts
object
```

when a concrete interface can be defined.

Each API property must include JSDoc describing:

- Its meaning.
- Valid values.
- Expected format when applicable.
- Relevant restrictions.

---

# API Response Contract

The TypeScript response types must match the backend response shapes exactly.

In particular:

## Facets

```ts
interface FacetsResponse {
    operation_types: OperationType[];
    business_types: BusinessType[];
    categories: Category[];
    min_date: string;
    max_date: string;
}
```

## Alerts

The endpoint returns an array directly:

```ts
AlertEntry[]
```

It does not return an object such as:

```ts
{
    alerts: AlertEntry[];
}
```

## Top Categories

The endpoint returns an array directly:

```ts
CategoryEntry[]
```

It does not return an object such as:

```ts
{
    categories: CategoryEntry[];
}
```

This distinction must be preserved so that the frontend contract accurately reflects the backend API.

---

# Implementation Boundary

This task specifies the frontend but does not implement it.

Do not create:

- React components.
- Pages.
- Hooks.
- Fetch requests.
- Axios requests.
- Backend endpoints.
- Database changes.

The deliverables for this task are only:

```text
frontend/specs/api-types.ts
frontend/specs/param-types.ts
frontend/specs/components.md
frontend/specs/README.md
```
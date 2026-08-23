# Frontend Component Specification

This document describes the frontend components required for the new financial dashboard features.

The purpose of this specification is to define component responsibilities, props, data dependencies, validation rules and conditional rendering behavior before implementation.

No React components or API calls are implemented as part of this specification.

---

# Feature 1 — Dashboard Date Range Filter

## `DateRangeFilter`

Allows the user to restrict the financial dashboard data to a specific date range.

### Props

```ts
interface DateRangeFilterProps {
    startDate?: string;
    endDate?: string;
    minDate: string;
    maxDate: string;
    onStartDateChange: (value?: string) => void;
    onEndDateChange: (value?: string) => void;
}
```

### Rendering

The component renders:

- A start-date input.
- An end-date input.
- The earliest available dataset date.
- The latest available dataset date.

All dates use the format:

`YYYY-MM-DD`

The available date boundaries are obtained from:

`GET /api/metrics/facets`

The API fields used are:

- `min_date`
- `max_date`

### Behavior

Both date fields are optional.

When both fields are empty:

- `start_date` is omitted.
- `end_date` is omitted.
- The dashboard displays all available data.

When only the start date is populated:

- `start_date` is included in requests.
- `end_date` is omitted.

When only the end date is populated:

- `end_date` is included in requests.
- `start_date` is omitted.

When both fields are populated:

- Both parameters are included.
- The range is inclusive.

### Validation

If both dates have values:

```text
startDate <= endDate
```

must be true.

The start date must not be earlier than `min_date`.

The end date must not be later than `max_date`.

An invalid range must display a validation state and must not trigger a request using the invalid values.

### Dashboard integration

The active date range applies to all existing dashboard metrics that support `start_date` and `end_date`.

It also applies to the anomaly table defined in Feature 2.

---

# Feature 2 — Anomaly Alerts

## `AlertsThresholdInput`

Allows the user to configure the minimum increase required for a period to be considered anomalous.

### Props

```ts
interface AlertsThresholdInputProps {
    threshold: number;
    onThresholdChange: (threshold: number) => void;
}
```

### Rendering

The component renders a numeric input.

Valid values:

- Minimum: `0.01`
- Maximum: `1.0`
- Default: `0.3`

The threshold is expressed as a ratio.

Examples:

- `0.1` = 10%
- `0.3` = 30%
- `1.0` = 100%

Values outside the valid range must not be submitted.

---

## `AlertsTable`

Displays periods where financial outcomes increased unexpectedly compared with the three previous periods.

### Props

```ts
interface AlertsTableProps {
    alerts: AlertEntry[];
    isLoading: boolean;
    error?: string;
}
```

### Endpoint

```text
GET /api/metrics/alerts
```

### Query parameters

The request uses:

- `threshold`
- `start_date` when selected
- `end_date` when selected

The endpoint uses monthly grouping by default.

### Columns

The table contains four columns.

| Column | API field |
| --- | --- |
| Period | `period` |
| Recorded outcome | `outcome_total` |
| Previous three-period average | `baseline_average` |
| Percentage increase | `increase_ratio` |

`increase_ratio` is returned by the API as a ratio and should be formatted as a percentage for display.

Example:

```text
0.35 → 35%
```

### Loading state

While the alerts request is pending, the component displays a loading state.

Previously loaded table data should not be presented as if it belonged to the new filter request.

### Error state

If the request fails, the component displays an explicit error state.

The table area must remain present so that the user understands that the functionality exists but could not load.

### Empty state

If the request succeeds and returns an empty array, the table must not disappear.

Display an explicit message such as:

> No anomalies were detected for the selected threshold and date range.

### Date-range behavior

The table shares the same active date range as the main dashboard.

If only one date exists, only that query parameter is sent.

If neither date exists, both date parameters are omitted.

---

# Feature 3 — B2B vs B2C Income Comparison

## `BusinessComparisonPage`

Represents the dedicated B2B versus B2C income comparison page.

### Rendering

The page contains:

1. A shared date-range filter.
2. A B2B top-categories panel.
3. A B2C top-categories panel.
4. One chart comparing B2B total income against B2C total income.

The B2B and B2C panels should appear next to each other when the viewport has enough horizontal space.

Both panels always use the same active date range.

---

## `BusinessCategoryPanel`

Represents one side of the comparison.

### Props

```ts
interface BusinessCategoryPanelProps {
    businessType: "B2B" | "B2C";
    categories: CategoryEntry[];
    isLoading: boolean;
    error?: string;
}
```

### Responsibilities

The component:

- Identifies whether the panel represents B2B or B2C.
- Displays the group's five highest-income categories.
- Displays loading, error and empty states independently from the other group.
- Calculates the display percentage for each category.

---

## `TopCategoriesTable`

Displays the highest-income categories for one business group.

### Props

```ts
interface TopCategoriesTableProps {
    businessType: "B2B" | "B2C";
    categories: CategoryEntry[];
    groupTotal: number;
}
```

### Endpoint

```text
GET /api/metrics/categories/top
```

### Request for B2B

The request must include:

```text
operation_type=income
limit=5
business_type=B2B
```

It also includes `start_date` and/or `end_date` when selected.

### Request for B2C

The request must include:

```text
operation_type=income
limit=5
business_type=B2C
```

It also includes `start_date` and/or `end_date` when selected.

### Columns

The table displays:

1. Category name.
2. Total income.
3. Percentage of the business group's total income.

The corresponding API fields are:

- Category name: `category`
- Total income: `total_amount`

The API does not return a percentage field.

The frontend must derive the displayed percentage using the income total available for the corresponding business group:

```text
percentage = category total_amount / business group total income × 100
```

The result should be formatted as a percentage for display.

### Empty B2B state

If the B2B request returns an empty array, the B2B panel remains visible and displays:

> No B2B income categories are available for the selected date range.

The B2C panel continues rendering independently.

### Empty B2C state

If the B2C request returns an empty array, the B2C panel remains visible and displays:

> No B2C income categories are available for the selected date range.

The B2B panel continues rendering independently.

### Both groups empty

If both arrays are empty:

- Both panels remain visible.
- Each panel displays its own empty-state message.
- The comparison chart represents both totals as zero.

---

## `BusinessIncomeComparisonChart`

Displays the total income for B2B and B2C in a single visual comparison.

### Props

```ts
interface BusinessIncomeComparisonChartProps {
    b2bTotal: number;
    b2cTotal: number;
    isLoading: boolean;
}
```

### Rendering

The chart contains exactly two compared values:

- B2B total income.
- B2C total income.

Both totals must correspond to the currently active date range.

A group with no income must be represented with a total of `0` rather than being removed from the chart.

---

# Shared Conditional Rendering Requirements

Each data-driven section must define explicit UI states.

## Loading

Display a loading indicator while its corresponding request is pending.

## Error

Display an explicit error message if the request fails.

## Empty result

Display an explicit no-data message rather than removing the component.

## Data available

Render the requested table or chart using the returned data.

---

# Shared Date Behavior

All features use dates formatted as:

```text
YYYY-MM-DD
```

Supported states are:

| Start date | End date | Behavior |
| --- | --- | --- |
| Empty | Empty | Do not send either parameter |
| Filled | Empty | Send only `start_date` |
| Empty | Filled | Send only `end_date` |
| Filled | Filled | Send both parameters |
| Start > End | Filled | Display validation error and do not issue the invalid request |
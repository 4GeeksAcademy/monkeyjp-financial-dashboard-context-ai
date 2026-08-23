# Financial Dashboard Data Formatting

## Objective

Ensure that financial values displayed in the dashboard use consistent, readable, and locale-aware formatting without changing the underlying data.

## Inputs

Inspect the parts of the financial dashboard that display:

- currency values
- percentages
- KPI values
- transaction amounts
- chart values
- financial summaries
- chart tooltips

Relevant files may include:

- financial utility functions
- KPI components
- chart components
- transaction tables
- summary cards

## Instructions

### 1. Currency formatting

Do not manually concatenate currency symbols.

Avoid:

"$" + amount

Prefer Intl.NumberFormat or an existing shared formatter.

Example:

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

currencyFormatter.format(amount)

Reuse formatter instances when possible instead of creating them repeatedly.

### 2. Percentage formatting

Use a consistent percentage format throughout the dashboard.

Avoid manually adding the "%" symbol when a shared formatter already exists.

Example:

const percentFormatter = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 1,
})

### 3. Preserve numeric data

Financial values must remain numeric in application state, calculations, and data models.

Correct:

balance: 1250.5

Avoid:

balance: "$1,250.50"

Formatting belongs in the presentation layer.

### 4. Negative values

Negative financial values must preserve their numeric sign.

Do not rely only on color to communicate whether a value is positive or negative.

Prefer explicit values such as:

-$1,250

or additional textual context when necessary.

### 5. Formatting consistency

The same financial value should follow the same formatting rules across:

- KPI cards
- charts
- chart tooltips
- tables
- summaries

Avoid duplicating formatting logic across components.

Prefer shared utility functions where appropriate.

### 6. Do not change business logic

This skill is only about data presentation and formatting.

Do not:

- modify financial formulas
- change KPI calculations
- change API contracts
- change raw mock data solely for display formatting
- change backend data solely for display formatting
- convert numeric values into formatted strings before the presentation layer

## Expected Output

After applying this skill:

- currencies follow one consistent formatting strategy
- percentages follow one consistent formatting strategy
- negative values are understandable without relying only on color
- numeric values remain numeric internally
- duplicated formatting code is minimized
- existing calculations remain unchanged
- dashboard behavior remains unchanged

## Acceptance Criteria

- No manually concatenated currency symbols remain in relevant presentation code.
- Shared formatting utilities are reused when available.
- Percentage formatting is consistent across the dashboard.
- Negative financial values preserve an explicit numeric sign.
- Financial values remain numeric in state, models, and calculations.
- No business logic or financial formulas are changed.
- Existing tests continue to pass.
- npm run build completes successfully.
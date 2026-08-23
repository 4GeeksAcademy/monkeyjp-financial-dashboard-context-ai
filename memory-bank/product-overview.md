# Product Overview

## Product

Financial Metrics Dashboard is a full-stack application used to inspect
and visualize financial activity.

Its current implementation focuses on presenting financial movements,
derived metrics and graphical financial information.

---

## Main capabilities

The application works with financial movements containing information
such as:

* Date.
* Amount.
* Operation type.
* Category.
* Business segment.

Financial operations can represent income or outcome movements.

The backend can process these movements to provide information including:

* Financial movement lists.
* Filtered financial information.
* Financial summaries.
* B2B and B2C information.
* Comparisons.
* Alerts.
* Aggregated metrics.

---

## User interface

The React frontend provides a dashboard that retrieves data from the
backend and displays financial indicators and charts.

The frontend contains reusable dashboard components and utility
functions for processing financial information.

---

## Backend

The FastAPI backend exposes the financial API used by the frontend.

It is responsible for:

* Generating the current financial dataset.
* Filtering movements.
* Aggregating data.
* Calculating financial summaries.
* Returning structured API responses.

---

## Current data model

The current application uses generated mock financial movements.

These values are deterministic because the generator uses a fixed random
seed.

There is currently no persistent production database for financial
movements.

This distinction is important for future contributors because the
current API behavior should not be mistaken for a production data
architecture.

---

## Current project goal

The current project is best understood as a working financial-dashboard
prototype.

Its existing architecture is sufficient for the current feature set,
but some responsibilities may need to be separated if the application
grows or persistent storage is introduced.

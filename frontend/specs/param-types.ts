import type {
    BusinessType,
    OperationType,
} from "./api-types";

/**
 * Optional date range shared by dashboard functionality.
 */
export interface DateRangeFilter {
    /**
     * Inclusive lower boundary of the requested period.
     *
     * Optional.
     * Format: YYYY-MM-DD.
     */
    start_date?: string;

    /**
     * Inclusive upper boundary of the requested period.
     *
     * Optional.
     * Format: YYYY-MM-DD.
     */
    end_date?: string;
}

/**
 * Valid grouping intervals supported by the alerts endpoint.
 */
export type GroupBy = "day" | "week" | "month";

/**
 * Query parameters accepted by GET /api/metrics/alerts.
 */
export interface AlertsParams extends DateRangeFilter {
    /**
     * Ratio used to determine whether an outcome increase
     * should be considered anomalous.
     *
     * Feature requirement:
     * minimum: 0.01
     * maximum: 1.0
     * default: 0.3
     */
    threshold?: number;

    /**
     * Time interval used to aggregate financial movements.
     *
     * Possible values: "day", "week", "month".
     * Default: "month".
     */
    group_by?: GroupBy;

    /**
     * Optional business group used to restrict anomaly detection.
     *
     * Possible values: "B2B" and "B2C".
     */
    business_type?: BusinessType;
}

/**
 * Query parameters used by
 * GET /api/metrics/categories/top.
 */
export interface TopCategoriesParams extends DateRangeFilter {
    /**
     * Financial operation to aggregate.
     *
     * For the B2B vs B2C comparison this value must be "income".
     */
    operation_type: OperationType;

    /**
     * Maximum number of categories returned.
     *
     * API valid range: 1 to 20.
     * For the B2B vs B2C comparison this value must be 5.
     */
    limit: number;

    /**
     * Business group whose categories should be returned.
     *
     * Possible values: "B2B" and "B2C".
     */
    business_type: BusinessType;
}
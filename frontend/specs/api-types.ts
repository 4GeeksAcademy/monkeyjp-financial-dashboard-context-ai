/**
 * Valid financial operation types supported by the API.
 */
export type OperationType = "income" | "outcome";

/**
 * Valid business types supported by the API.
 */
export type BusinessType = "B2B" | "B2C";

/**
 * Valid financial categories supported by the API.
 */
export type Category =
    | "suppliers"
    | "sales"
    | "operational"
    | "administrative"
    | "others";

/**
 * Response returned by GET /api/metrics/facets.
 *
 * Contains the available filter values and the complete
 * date range of the financial dataset.
 */
export interface FacetsResponse {
    /**
     * Financial operation types available in the dataset.
     *
     * Possible values: "income" and "outcome".
     */
    operation_types: OperationType[];

    /**
     * Business groups available in the dataset.
     *
     * Possible values: "B2B" and "B2C".
     */
    business_types: BusinessType[];

    /**
     * Financial categories available in the dataset.
     */
    categories: Category[];

    /**
     * Earliest date available in the dataset.
     *
     * Format: YYYY-MM-DD.
     */
    min_date: string;

    /**
     * Latest date available in the dataset.
     *
     * Format: YYYY-MM-DD.
     */
    max_date: string;
}

/**
 * Represents one anomaly detected by the metrics alerts endpoint.
 */
export interface AlertEntry {
    /**
     * Aggregated period in which the anomaly was detected.
     *
     * The format depends on the grouping used by the endpoint.
     * For the default monthly grouping the format is YYYY-MM.
     */
    period: string;

    /**
     * Total outcome recorded during the anomalous period.
     */
    outcome_total: number;

    /**
     * Average outcome from the three previous periods used
     * as the anomaly detection baseline.
     */
    baseline_average: number;

    /**
     * Increase of the current outcome relative to the baseline.
     *
     * Expressed as a ratio.
     * Example: 0.30 represents a 30% increase.
     */
    increase_ratio: number;
}

/**
 * Response returned by GET /api/metrics/alerts.
 *
 * The API returns an array of anomaly entries directly.
 */
export interface AlertsResponse extends Array<AlertEntry> {}

/**
 * Represents one category returned by
 * GET /api/metrics/categories/top.
 */
export interface CategoryEntry {
    /**
     * Financial category represented by this entry.
     */
    category: Category;

    /**
     * Operation type used to calculate the category total.
     *
     * For the B2B vs B2C comparison this must be "income".
     */
    operation_type: OperationType;

    /**
     * Sum of all matching financial movements
     * for this category.
     */
    total_amount: number;
}

/**
 * Response returned by GET /api/metrics/categories/top.
 *
 * The API returns the category entries directly as an array.
 */
export interface TopCategoriesResponse extends Array<CategoryEntry> {}
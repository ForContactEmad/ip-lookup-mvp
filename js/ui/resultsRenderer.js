// ============================================================
// DOM Elements
// ============================================================

const results = document.getElementById("results");
const loading = document.getElementById("loading");
const formError = document.getElementById("formError");

const resultIp = document.getElementById("resultIp");
const countryName = document.getElementById("countryName");
const cityName = document.getElementById("cityName");
const regionName = document.getElementById("regionName");
const latitude = document.getElementById("latitude");
const longitude = document.getElementById("longitude");
const timezone = document.getElementById("timezone");
const ispName = document.getElementById("ispName");


// ============================================================
// Result Rendering
// ============================================================

/**
 * Displays IP information returned by the IPstack API.
 *
 * @param {Object} data - IPstack API response.
 * @returns {void}
 *
 * @security
 * - Uses textContent instead of innerHTML.
 * - Prevents API data from being interpreted as HTML.
 * - Safely handles missing or incomplete API fields.
 *
 * @dependsOn
 * - #results
 * - #resultIp
 * - #countryName
 * - #cityName
 * - #regionName
 * - #latitude
 * - #longitude
 * - #timezone
 * - #ispName
 */
export function displayResult(data) {
    if (!data || typeof data !== "object") {
        return;
    }

    results.classList.remove("d-none");

    resultIp.textContent =
        data.ip || "-";

    countryName.textContent =
        data.country_name || "-";

    cityName.textContent =
        data.city || "-";

    regionName.textContent =
        data.region_name || "-";

    latitude.textContent =
        data.latitude ?? "-";

    longitude.textContent =
        data.longitude ?? "-";

    timezone.textContent =
        data.time_zone?.id || "-";

    ispName.textContent =
        data.connection?.isp || "-";
}


// ============================================================
// Loading State
// ============================================================

/**
 * Displays the loading indicator while an API request is running.
 *
 * @returns {void}
 *
 * @dependsOn
 * - #loading
 */
export function showLoading() {
    loading.classList.remove("d-none");
}


/**
 * Hides the loading indicator after the API request completes.
 *
 * @returns {void}
 *
 * @dependsOn
 * - #loading
 */
export function hideLoading() {
    loading.classList.add("d-none");
}


// ============================================================
// Error State
// ============================================================

/**
 * Displays an error message to the user.
 *
 * @param {string} message - The error message to display.
 * @returns {void}
 *
 * @security
 * - Uses textContent to prevent HTML injection.
 *
 * @dependsOn
 * - #formError
 */
export function showError(message) {
    formError.textContent =
        typeof message === "string"
            ? message
            : "Something went wrong.";

    formError.classList.remove("d-none");
}


/**
 * Clears the current error message.
 *
 * @returns {void}
 *
 * @dependsOn
 * - #formError
 */
export function hideError() {
    formError.textContent = "";
    formError.classList.add("d-none");
}


// ============================================================
// Result State
// ============================================================

/**
 * Hides the current IP lookup results.
 *
 * @returns {void}
 *
 * @dependsOn
 * - #results
 */
export function hideResults() {
    results.classList.add("d-none");
}
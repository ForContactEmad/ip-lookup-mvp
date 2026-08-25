import { fetchIpInformation } from "./api/ipstack.js";

import {
    isValidIPAddress
} from "./validation/ipValidator.js";

import {
    displayResult,
    showLoading,
    hideLoading,
    showError,
    hideError,
    hideResults
} from "./ui/resultsRenderer.js";


// ============================================================
// DOM Elements
// ============================================================

const lookupForm = document.getElementById("lookupForm");
const ipInput = document.getElementById("ipInput");


// ============================================================
// Event Handlers
// ============================================================

/**
 * Handles the IP lookup form submission.
 *
 * @param {SubmitEvent} event - The form submission event.
 * @returns {Promise<void>}
 *
 * @dependsOn
 * - isValidIPAddress()
 * - handleIpLookup()
 * - showError()
 * - hideError()
 * - hideResults()
 */
lookupForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const ipAddress = ipInput.value.trim();

    hideError();
    hideResults();

    if (!ipAddress) {
        showError("Please enter an IP address.");
        return;
    }

    if (!isValidIPAddress(ipAddress)) {
        showError(
            "Please enter a valid IPv4 or IPv6 address."
        );

        return;
    }

    await handleIpLookup(ipAddress);
});


// ============================================================
// Application Logic
// ============================================================

/**
 * Coordinates the IP lookup workflow between the validation,
 * API, and user interface layers.
 *
 * @param {string} ipAddress - A validated IPv4 or IPv6 address.
 * @returns {Promise<void>}
 *
 * @dependsOn
 * - fetchIpInformation()
 * - showLoading()
 * - hideLoading()
 * - displayResult()
 * - showError()
 */
async function handleIpLookup(ipAddress) {
    showLoading();

    try {
        const data = await fetchIpInformation(ipAddress);

        displayResult(data);

    } catch (error) {
        console.error("IP lookup error:", error);

        const errorMessage =
            error instanceof Error
                ? error.message
                : "Something went wrong while looking up the IP address.";

        showError(errorMessage);

    } finally {
        hideLoading();
    }
}
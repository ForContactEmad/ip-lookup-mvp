import { API_KEY } from "../config/config.local.js";

/**
 * Maximum amount of time allowed for an IPstack API request.
 *
 * @constant
 * @type {number}
 */
const REQUEST_TIMEOUT = 10000; // 10 seconds


/**
 * Sends an IP address lookup request to the IPstack API.
 *
 * @param {string} ipAddress - A validated IPv4 or IPv6 address.
 * @returns {Promise<Object>} The IPstack API response.
 *
 * @throws {Error} When the request fails, times out,
 * or IPstack returns an API error.
 *
 * @dependsOn
 * - IPstack REST API
 *
 * @security
 * - API key is currently used for development only.
 * - API key must never be committed to Git.
 * - Production implementation will move this request to Laravel.
 * - User input is encoded before being added to the request URL.
 * - API responses are validated before being returned.
 */
export async function fetchIpInformation(ipAddress) {
    const endpoint =
        `https://api.ipstack.com/${encodeURIComponent(ipAddress)}`;
    const url =
        `${endpoint}?access_key=${encodeURIComponent(API_KEY)}`;

    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
        controller.abort();
    }, REQUEST_TIMEOUT);

    try {
        const response = await fetch(url, {
            signal: controller.signal
        });

       if (!response.ok) {
    if (response.status === 429) {
        throw new Error(
            "Too many requests. Please wait a moment and try again."
        );
    }

    throw new Error(
        `IPstack request failed with status ${response.status}.`
    );
}

        let data;

        try {
            data = await response.json();
        } catch {
            throw new Error(
                "IPstack returned an invalid response."
            );
        }

        if (data.error) {
            throw new Error(
                data.error.info || "IP lookup failed."
            );
        }

        return data;

    } catch (error) {
        if (error.name === "AbortError") {
            throw new Error(
                "The IP lookup request timed out. Please try again."
            );
        }

        if (error instanceof TypeError) {
            throw new Error(
                "Unable to connect to IPstack. Please check your internet connection."
            );
        }

        throw error;

    } finally {
        clearTimeout(timeoutId);
    }
}
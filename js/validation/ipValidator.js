/**
 * Validates whether the provided value is a valid IPv4 address.
 *
 * @param {string} ipAddress - The IP address to validate.
 * @returns {boolean} True when the value is a valid IPv4 address.
 *
 * @security
 * - Rejects malformed input before it reaches the API layer.
 * - Does not execute or interpret the provided value.
 */
export function isValidIPv4(ipAddress) {
    if (typeof ipAddress !== "string") {
        return false;
    }

    const parts = ipAddress.split(".");

    if (parts.length !== 4) {
        return false;
    }

    return parts.every((part) => {
        if (!/^\d+$/.test(part)) {
            return false;
        }

        if (part.length > 1 && part.startsWith("0")) {
            return false;
        }

        const number = Number(part);

        return number >= 0 && number <= 255;
    });
}


/**
 * Validates whether the provided value is a valid IPv6 address.
 *
 * Supports:
 * - Full IPv6 addresses.
 * - Compressed IPv6 addresses using "::".
 * - IPv4-mapped IPv6 addresses.
 *
 * @param {string} ipAddress - The IP address to validate.
 * @returns {boolean} True when the value is a valid IPv6 address.
 *
 * @security
 * - Rejects malformed input before it reaches the API layer.
 * - Does not execute or interpret the provided value.
 */
export function isValidIPv6(ipAddress) {
    if (typeof ipAddress !== "string") {
        return false;
    }

    if (!ipAddress.includes(":")) {
        return false;
    }

    const parts = ipAddress.split("::");

    if (parts.length > 2) {
        return false;
    }

    const hasCompression = parts.length === 2;

    const leftPart = parts[0];
    const rightPart = parts[1] || "";

    const leftGroups = leftPart
        ? leftPart.split(":")
        : [];

    const rightGroups = rightPart
        ? rightPart.split(":")
        : [];

    const allGroups = [
        ...leftGroups,
        ...rightGroups
    ];

    if (allGroups.length === 0) {
        return false;
    }

    const hasIPv4 = allGroups.some((group) =>
        group.includes(".")
    );

    if (hasIPv4) {
        const ipv4Group = allGroups[allGroups.length - 1];

        if (!ipv4Group.includes(".")) {
            return false;
        }

        const ipv4Parts = ipv4Group.split(".");

        if (ipv4Parts.length !== 4) {
            return false;
        }

        const isValidIPv4 = ipv4Parts.every((part) => {
            if (!/^\d+$/.test(part)) {
                return false;
            }

            if (
                part.length > 1 &&
                part.startsWith("0")
            ) {
                return false;
            }

            const number = Number(part);

            return number >= 0 && number <= 255;
        });

        if (!isValidIPv4) {
            return false;
        }
    }

    const groupsWithoutIPv4 = hasIPv4
        ? allGroups.slice(0, -1)
        : allGroups;

    const areHexGroupsValid = groupsWithoutIPv4.every(
        (group) => /^[A-Fa-f0-9]{1,4}$/.test(group)
    );

    if (!areHexGroupsValid) {
        return false;
    }

    const groupCount = groupsWithoutIPv4.length;

    if (hasIPv4) {
        if (groupCount > 6) {
            return false;
        }
    } else if (groupCount > 8) {
        return false;
    }

    if (hasCompression) {
        return groupCount < (hasIPv4 ? 7 : 8);
    }

    return groupCount === (hasIPv4 ? 6 : 8);
}


/**
 * Validates whether the provided value is a valid IPv4 or IPv6 address.
 *
 * @param {string} ipAddress - The IP address to validate.
 * @returns {boolean} True when the address is valid.
 *
 * @dependsOn
 * - isValidIPv4()
 * - isValidIPv6()
 */
export function isValidIPAddress(ipAddress) {
    return (
        isValidIPv4(ipAddress) ||
        isValidIPv6(ipAddress)
    );
}
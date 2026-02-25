/**
 * Extracts the two numbers from a ratio string in the format "x:y".
 * @param ratio - The ratio string (e.g., "1:1", "16:9", "4:3")
 * @returns An array containing the two numbers [x, y]
 */
export const parseRatio = (ratioString) => {
    const parts = ratioString.split(":");
    if (parts.length !== 2) {
        return [4, 3]; // Default fallback if format is invalid
    }
    const width = parseInt(parts[0], 10);
    const height = parseInt(parts[1], 10);
    if (isNaN(width) || isNaN(height) || height === 0) {
        return [4, 3]; // Default fallback for invalid numbers
    }
    return [width, height];
};
//# sourceMappingURL=utils.js.map
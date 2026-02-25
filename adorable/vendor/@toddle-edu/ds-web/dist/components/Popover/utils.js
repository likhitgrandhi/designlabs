// Helper function to check if a value should be applied (not null, undefined, or empty string)
const isValidPaddingValue = (value) => {
    return value !== null && value !== undefined && value !== "";
};
/**
 * Parses padding array values and returns individual padding values for CSS styles
 * Supports 1-4 values similar to CSS padding property, but as an array
 * Accepts strings (e.g., "16px", "1rem") or numbers (e.g., 16, 20, 0)
 * Empty strings, null, or undefined values mean "don't override" that specific padding
 * Zero values (0, "0px") are treated as valid padding and will be applied
 */
export const parsePaddingArray = (paddingArray) => {
    if (paddingArray.length === 0)
        return {};
    const result = {};
    // CSS padding shorthand logic: top, right=top, bottom=top, left=right
    // 1 value: [16] → top=16, right=16, bottom=16, left=16
    // 2 values: [16, 24] → top=16, right=24, bottom=16, left=24
    // 3 values: [16, 24, 32] → top=16, right=24, bottom=32, left=24
    // 4 values: [16, 24, 32, 40] → top=16, right=24, bottom=32, left=40
    const [top, right = top, bottom = top, left = right] = paddingArray;
    if (isValidPaddingValue(top))
        result.paddingTop = top;
    if (isValidPaddingValue(right))
        result.paddingRight = right;
    if (isValidPaddingValue(bottom))
        result.paddingBottom = bottom;
    if (isValidPaddingValue(left))
        result.paddingLeft = left;
    return result;
};
//# sourceMappingURL=utils.js.map
import { useEffect, useState } from "react";
import { FONT_HEIGHT_PRECISION_VALUE } from "../Utils/commonHelpers";
/**
 * Custom hook to detect if text is wrapping to multiple lines within an element.
 * This hook monitors changes to dependencies and recalculates whether text is wrapping
 * based on the element's height compared to its line height.
 *
 * @param elementRef - React ref to the HTML element containing the text
 * @param hasMultilineOptions - Boolean flag indicating if multiline text is enabled
 * @param dependencies - Array of dependencies that should trigger recalculation
 * @returns boolean indicating whether the text is wrapping to multiple lines
 */
export const useTextWrappingDetection = (elementRef, hasMultilineOptions, dependencies = []) => {
    const [isTextWrapping, setIsTextWrapping] = useState(false);
    // Combine stable dependencies with user-provided ones
    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => {
        setIsTextWrapping(() => {
            if (elementRef.current && hasMultilineOptions) {
                const element = elementRef.current;
                const computedStyle = window.getComputedStyle(element);
                const lineHeight = parseFloat(computedStyle.lineHeight);
                const elementHeight = element.offsetHeight;
                // If element height is greater than line height, text is wrapping
                return elementHeight > lineHeight * FONT_HEIGHT_PRECISION_VALUE; // Adding small buffer for precision
            }
            return false;
        });
    }, [elementRef, hasMultilineOptions, ...dependencies]);
    return isTextWrapping;
};
//# sourceMappingURL=useTextWrappingDetection.js.map
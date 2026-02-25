import { RefObject } from "react";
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
export declare const useTextWrappingDetection: (elementRef: RefObject<HTMLElement>, hasMultilineOptions: boolean, dependencies?: import("react").DependencyList) => boolean;

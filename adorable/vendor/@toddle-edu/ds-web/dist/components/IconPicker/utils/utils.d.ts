import React from "react";
import { IconProp } from "./types";
export declare const ICON_PICKER_TAB: {
    value: string;
    label: string;
};
export declare const EMOJI_PICKER_TAB: {
    value: string;
    label: string;
};
export declare const IMAGE_PICKER_TAB: {
    value: string;
    label: string;
};
export declare type TabType = "icon" | "emoji" | "image";
export declare const colorPalette: {
    color: string;
    name: string;
}[];
export declare const DEFAULT_ICON_COLOR: string;
export declare const defaultIcons: IconProp[];
/**
 * Validation result interface
 */
interface ValidationResult {
    valid: boolean;
    error?: string;
}
/**
 * SVG processing result interface
 */
export interface SVGProcessingResult {
    valid: boolean;
    error?: string;
    processedSvg?: string;
}
/**
 * Validates if a file is a valid icon file (SVG only)
 * @param file - The file to validate
 * @returns Validation result with error message if invalid
 */
export declare const validateFileTypeAndSize: (file: File) => ValidationResult;
/**
 * Validates if a file is a valid image file
 * @param file - The file to validate
 * @returns Validation result with error message if invalid
 */
export declare const validateImageFile: (file: File) => ValidationResult;
/**
 * Checks if a file is an SVG
 * @param file - The file to check
 * @returns True if file is SVG
 */
export declare const isSVGFile: (file: File) => boolean;
/**
 * Reads a file as text
 * @param file - The file to read
 * @returns Promise resolving to text string
 */
export declare const readFileAsText: (file: File) => Promise<string>;
/**
 * Validates and processes SVG file
 * @param file - The SVG file to process
 * @returns Promise resolving to processing result
 */
export declare const validateSVGContents: (file: File) => Promise<SVGProcessingResult>;
export declare const validateAndProcessSVG: (file: File) => Promise<{
    valid: boolean;
    error: string;
    processedSvg?: undefined;
} | {
    valid: boolean;
    processedSvg: string;
    error?: undefined;
}>;
/**
 * Converts SVG string to React SVG element
 * @param svgString - SVG content as string
 * @param color - Color to apply to the SVG
 * @returns React element representing the SVG, or null if parsing fails
 */
export declare const convertSVGStringToReactElement: (svgString: string) => React.ReactElement | null;
export {};

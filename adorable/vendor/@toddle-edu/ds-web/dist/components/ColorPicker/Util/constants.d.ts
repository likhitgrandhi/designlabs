export interface ColorObjectTypeV3 {
    color: string | null;
    "aria-label"?: string;
}
/**
 * Visual palette with 10 essential colors for basic visual elements
 */
export declare const visualPalette: ColorObjectTypeV3[];
/**
 * Text palette with 30 colors optimized for text and typography
 */
export declare const textExtraLightPalette: ColorObjectTypeV3[];
export declare const textLightPalette: ColorObjectTypeV3[];
export declare const textDarkPalette: ColorObjectTypeV3[];
/**
 * RTE (Rich Text Editor) palette with 30 colors for content editing
 */
export declare const rtePalette: ColorObjectTypeV3[];
/**
 * Full palette with 70 comprehensive colors for advanced use cases (like doc editor)
 */
export declare const fullPalette: ColorObjectTypeV3[];

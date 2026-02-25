export declare type PaddingValue = string | number | null | undefined;
export declare type BodyPaddingArrayType = [] | [PaddingValue] | [PaddingValue, PaddingValue] | [PaddingValue, PaddingValue, PaddingValue] | [PaddingValue, PaddingValue, PaddingValue, PaddingValue];
declare type PaddingResult = {
    paddingTop?: string | number;
    paddingRight?: string | number;
    paddingBottom?: string | number;
    paddingLeft?: string | number;
};
/**
 * Parses padding array values and returns individual padding values for CSS styles
 * Supports 1-4 values similar to CSS padding property, but as an array
 * Accepts strings (e.g., "16px", "1rem") or numbers (e.g., 16, 20, 0)
 * Empty strings, null, or undefined values mean "don't override" that specific padding
 * Zero values (0, "0px") are treated as valid padding and will be applied
 */
export declare const parsePaddingArray: (paddingArray: PaddingValue[]) => PaddingResult;
export {};

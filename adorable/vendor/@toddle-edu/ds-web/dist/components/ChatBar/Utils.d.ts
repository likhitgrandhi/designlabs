import type { OptionDataTypeV2 } from "./types";
export declare const WrapperElement = "div";
export declare const IMAGE_WIDTH = 56;
export declare const MEDIA_CARD_WIDTH = 240;
export declare const TRIGGER = "@";
export declare const STYLES: {
    input: {
        overflow: string;
        maxHeight: number;
        outline: string;
        fontWeight: number;
        paddingBottom: string;
        border: string;
        lineHeight: string;
        fontSizes: string;
    };
    highlighter: {
        boxSizing: string;
        overflow: string;
        maxHeight: number;
        paddingBottom: string;
        fontWeight: number;
        border: string;
        lineHeight: string;
        fontSizes: string;
    };
    suggestions: {
        width: string;
        list: {
            boxShadow: string;
            borderRadius: string;
            height: string;
            overflow: string;
            maxHeight: string;
            width: string;
            padding: string;
            background: string;
        };
        item: {
            "&focused": {
                backgroundColor: string;
            };
        };
    };
};
export declare const displayTransform: (id: any, display: any) => string;
export declare const CONFIG: {
    markup: string;
    regex: RegExp;
    displayTransform: (id: any, display: any) => string;
}[];
export declare const getSortedOptions: (options: OptionDataTypeV2[]) => any;
export declare const setScroll: (id: string) => string[];

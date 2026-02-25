import { OptionDataType } from "./ChatBar";
export declare const IMAGE_WIDTH = 64;
export declare const MEDIA_CARD_WIDTH = 184;
export declare const TRIGGER = "@";
export declare const STYLES: {
    input: {
        overflow: string;
        maxHeight: number;
        border: string;
        outline: string;
        padding: string;
        fontWeight: number;
    };
    highlighter: {
        boxSizing: string;
        overflow: string;
        maxHeight: number;
        padding: string;
        fontWeight: number;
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
            padding: string;
            "&focused": {
                backgroundColor: string;
            };
        };
    };
};
export declare const displayTransform: (id: any, display: any) => string;
export declare const CONFIG: {
    markup: string;
    regex: string;
    displayTransform: (id: any, display: any) => string;
}[];
export declare const getSortedOptions: (options: OptionDataType[]) => any;
export declare const setScroll: (id: string) => string[];

import type { TableV2HeaderThemeType, IconButtonVariantType } from "../../Utils/commonTypes";
import type { HeaderData, StickyColumnStyle } from "./types";
export declare const SORT_TYPES: string[];
export declare const HeaderCellBackgroundVariantStyleMap: {
    light: string;
    subtle: string;
};
export declare const HeaderCellBorderVariantStyleMap: {
    light: string;
    subtle: string;
};
export declare const SortDirectionMap: {
    readonly ASC: "ascending";
    readonly DESC: "descending";
};
export declare type AriaSortType = "ascending" | "descending" | "none";
export declare const IconButtonVariantStyleMap: Record<TableV2HeaderThemeType, IconButtonVariantType>;
export declare const getColumnOffset: (stickyColumns: Array<StickyColumnStyle>, header: HeaderData, headers: Array<HeaderData>) => number;
export declare const leafHeaders: (headers: Array<HeaderData>, header: HeaderData) => Array<HeaderData>;

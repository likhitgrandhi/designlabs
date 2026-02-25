import { TableHeaderThemeType, IconButtonVariantType } from "Utils/commonTypes";
import { HeaderData, StickyColumnStyle } from "./Table";
export declare const HeaderCellBackgroundVariantStyleMap: {
    light: string;
    subtle: string;
    dark: string;
};
export declare const HeaderCellBorderVariantStyleMap: {
    light: string;
    subtle: string;
    dark: string;
};
export declare const IconButtonVariantStyleMap: Record<TableHeaderThemeType, IconButtonVariantType>;
export declare const getColumnOffset: (stickyColumns: Array<StickyColumnStyle>, header: HeaderData, headers: Array<HeaderData>) => number;
export declare const leafHeaders: (headers: Array<HeaderData>, header: HeaderData) => Array<HeaderData>;

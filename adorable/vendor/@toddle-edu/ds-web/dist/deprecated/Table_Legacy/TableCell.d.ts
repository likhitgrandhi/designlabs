/// <reference types="react" />
import { CellData, HeaderData, StickyColumnStyle } from "./Table";
import { FilterObject } from "./TableHeaderFilter";
import { ThemeType } from "Utils/commonTypes";
export interface TableCellProps {
    cellData: CellData;
    header: HeaderData;
    headerTheme?: ThemeType;
    isHeaderCell?: boolean;
    isGrouped?: boolean;
    stickyColumns?: Array<StickyColumnStyle>;
    filterConfig?: Array<FilterObject>;
    filterCallback?: (value: Array<FilterObject>) => void;
    activeDropdownKey?: string;
    setActiveDropdownKey?: (key: string) => void;
}
export declare const TableCell: (props: TableCellProps) => JSX.Element;

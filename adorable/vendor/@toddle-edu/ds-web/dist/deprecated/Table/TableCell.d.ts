/// <reference types="react" />
import { CellData, HeaderData, TableSizeType, StickyColumnStyle } from "./Table";
import { FilterObject } from "./TableHeaderFilter";
import { TableHeaderThemeType } from "Utils/commonTypes";
export interface TableCellProps {
    cellData: CellData;
    header: HeaderData;
    headerTheme?: TableHeaderThemeType;
    isHeaderCell?: boolean;
    isGrouped?: boolean;
    stickyColumns?: Array<StickyColumnStyle>;
    filterConfig?: Array<FilterObject>;
    filterCallback?: (value: Array<FilterObject>) => void;
    activeDropdownKey?: string;
    setActiveDropdownKey?: (key: string) => void;
    tableId?: string;
    lang?: string;
    testId?: string;
    size?: TableSizeType;
}
export declare const TableCell: (props: TableCellProps) => JSX.Element;

import React from "react";
import { TableV2HeaderThemeType } from "../../Utils/commonTypes";
import { OptionInterface } from "../../deprecated/Dropdown";
declare type AlignmentType = "left" | "right" | "center";
export declare type SortDirections = "ASC" | "DESC" | "";
export declare type SortType = ["toggle", "dropdown"][number];
export interface CellData {
    key: string;
    value?: React.ReactElement | string | number;
    rowSpan?: number;
    colSpan?: number;
    subText?: string;
    prefix?: React.ReactElement;
    style?: React.CSSProperties;
    titleSuffix?: React.ReactElement;
    valueTooltipMaxWidth?: string;
    subTextTooltipMaxWidth?: string;
    "aria-label"?: string;
}
export interface Options {
    columnKey?: string;
    dropdownOptions: Array<FilterDropdown>;
}
export interface HeaderData extends CellData {
    entity?: string;
    alignment?: AlignmentType;
    sortType?: SortType;
    sortOptions?: Array<HeaderDropdownOption>;
    isSticky?: boolean;
    parent?: string;
    children?: Array<string>;
    level?: number;
    filterOptions?: Options;
    showFilterOnHover?: boolean;
    isMasked?: boolean;
}
export interface RowData {
    id: string | number;
    rowData: Array<CellData>;
    isArchived?: boolean;
    isDisabled?: boolean;
    isGrouped?: boolean;
    isCheckboxDisabled?: boolean;
    disableRowClick?: boolean;
    "aria-label"?: string;
}
export interface StickyColumnStyle {
    key?: string;
    width?: number;
    level?: number;
    rowSpan?: number;
}
export interface FilterObject {
    entity: string;
    direction?: SortDirections;
    sortEntity?: string;
    columnKey?: string;
    filterValues?: Array<string>;
}
export interface HeaderDropdownOption {
    key: string;
    label: string;
    sortEntity?: string;
    direction?: SortDirections;
    isDivider?: boolean;
    columnKey?: string;
}
export interface FilterDropdownOption {
    value: string;
    label: string;
    icon?: React.ReactElement;
}
export interface FilterDropdown {
    label: string;
    options: Array<FilterDropdownOption>;
}
export interface TableProps {
    headers: HeaderData[];
    data?: Array<RowData>;
    headerTheme?: TableV2HeaderThemeType;
    isHeaderFixed?: boolean;
    onRowClick?: (id: number | string) => void;
    filterConfig?: Array<FilterObject>;
    filterCallback?: (value: Array<FilterObject>) => void;
    rowsSelected?: Array<string | number>;
    onRowSelection?: (value: Array<string | number>) => void;
    onSelectAllCheckboxClick?: (value: Array<string | number>) => void;
    selectAllDropdownOptions?: OptionInterface[];
    onSelectAllDropdownOptionClick?: React.MouseEventHandler;
    isSelectAllCheckboxDisabled?: boolean;
    scrollContainerRef?: React.RefObject<HTMLDivElement>;
    hiddenColumns?: Array<string>;
    showBorder?: boolean;
    tableId?: string;
    lang?: string;
    testId?: string;
    showRowBackgroundOnHover?: boolean;
    showLastRowBorder?: boolean;
    checkboxCellStyles?: React.CSSProperties;
}
export interface AllTableProps extends TableProps {
    stickyColumns?: Array<StickyColumnStyle>;
    setStickyColumns?: (value: Array<StickyColumnStyle>) => void;
    onCheckboxClick?: (value: string | number, e: React.ChangeEvent<HTMLInputElement>) => void;
}
export interface TableCellProps {
    cellData: CellData;
    header: HeaderData;
    headerTheme?: TableV2HeaderThemeType;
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
}
export {};

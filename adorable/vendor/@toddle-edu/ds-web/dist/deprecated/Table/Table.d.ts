import React from "react";
import { FilterDropdown, FilterObject, HeaderDropdownOption } from "./TableHeaderFilter";
import { OptionInterface } from "../Dropdown";
import { TableHeaderThemeType, WithDsVersionProp } from "../../Utils/commonTypes";
import { ConfigureColumnsProps } from "./ConfigureColumns";
import { TableProps as TableV2Props } from "../../components/Table";
declare type AlignmentType = "left" | "right" | "center";
export declare type TableSizeType = "medium" | "large";
export declare const sortTypes: readonly ["toggle", "dropdown"];
declare type SortType = (typeof sortTypes)[number];
export interface CellData {
    key: string;
    value?: React.ReactElement | string | number;
    rowSpan?: number;
    colSpan?: number;
    subText?: string;
    prefix?: React.ReactElement;
    style?: React.CSSProperties;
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
export interface TableProps {
    headers: HeaderData[];
    data?: Array<RowData>;
    headerTheme?: TableHeaderThemeType;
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
    scrollContainerRef?: any;
    hiddenColumns?: Array<string>;
    showBorder?: boolean;
    tableId?: string;
    lang?: string;
    size?: TableSizeType;
    testId?: string;
    showRowBackgroundOnHover?: boolean;
}
export interface AllTableProps extends TableProps {
    stickyColumns?: Array<StickyColumnStyle>;
    setStickyColumns?: (value: Array<StickyColumnStyle>) => void;
    onCheckboxClick?: (value: string | number, e: React.ChangeEvent<HTMLInputElement>) => void;
}
export declare const TableContext: React.Context<{
    userHeaders: HeaderData[];
}>;
declare const TableSelector: {
    (props: (TableProps | TableV2Props) & WithDsVersionProp): JSX.Element;
    ConfigureColumns: (props: ConfigureColumnsProps) => JSX.Element;
};
export { TableSelector as Table };

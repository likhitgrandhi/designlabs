import React from "react";
import { FilterObject, HeaderDropdownOption } from "./TableHeaderFilter";
import { OptionInterface } from "../Dropdown";
import { ThemeType } from "Utils/commonTypes";
declare type AlignmentType = "left" | "right" | "center";
export declare const sortTypes: readonly ["toggle", "dropdown"];
declare type SortType = typeof sortTypes[number];
export interface CellData {
    key: string;
    value?: React.ReactElement | string | number;
    colSpan?: number;
    subText?: string;
    prefix?: React.ReactElement;
}
export interface HeaderData extends CellData {
    entity?: string;
    alignment?: AlignmentType;
    sortType?: SortType;
    sortOptions?: Array<HeaderDropdownOption>;
    style?: React.CSSProperties;
    isSticky?: boolean;
}
export interface RowData {
    id: string | number;
    rowData: Array<CellData>;
    isArchived?: boolean;
    isDisabled?: boolean;
    isGrouped?: boolean;
}
export interface StickyColumnStyle {
    key?: string;
    width?: number;
}
export interface TableProps {
    headers: HeaderData[];
    data?: Array<RowData>;
    headerTheme?: ThemeType;
    isHeaderFixed?: boolean;
    onRowClick?: (id: number | string) => void;
    filterConfig?: Array<FilterObject>;
    filterCallback?: (value: Array<FilterObject>) => void;
    rowsSelected?: Array<string | number>;
    onRowSelection?: (value: Array<string | number>) => void;
    selectAllDropdownOptions?: OptionInterface[];
    selectAllDropdownCallback?: React.MouseEventHandler;
    scrollContainerRef?: any;
    hiddenColumns?: Array<string>;
}
export interface AllTableProps extends TableProps {
    stickyColumns?: Array<StickyColumnStyle>;
    setStickyColumns?: (value: Array<StickyColumnStyle>) => void;
    onCheckboxClick?: (value: string | number, e: React.ChangeEvent<HTMLInputElement>) => void;
}
export declare const Table: (props: TableProps) => JSX.Element;
export {};

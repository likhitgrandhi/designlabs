import React from "react";
import { TableCellProps } from "./TableCell";
declare type SortDirections = "ASC" | "DESC" | "";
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
export declare const HeaderFilter: (props: TableCellProps) => JSX.Element;
export {};

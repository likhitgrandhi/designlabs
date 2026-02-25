/// <reference types="react" />
import { TableCellProps } from "./TableCell";
declare type SortDirections = "ASC" | "DESC" | "";
export interface FilterObject {
    entity: string;
    direction?: SortDirections;
    sortEntity?: string;
}
export interface HeaderDropdownOption {
    key: string;
    label: string;
    sortEntity?: string;
    direction?: SortDirections;
    isDivider?: boolean;
}
export declare const HeaderFilter: (props: TableCellProps) => JSX.Element;
export {};

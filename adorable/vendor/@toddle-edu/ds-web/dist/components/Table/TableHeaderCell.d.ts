/// <reference types="react" />
import type { AllTableProps, HeaderData, StickyColumnStyle } from "./types";
interface TableHeaderCellProps extends AllTableProps {
    header: HeaderData;
    stickyColumnWidths?: StickyColumnStyle[];
    activeDropdownKey?: string;
    setActiveDropdownKey?: (value: string) => void;
    isSubheader?: boolean;
    testId?: string;
}
export declare const TableHeaderCell: (props: TableHeaderCellProps) => JSX.Element;
export {};

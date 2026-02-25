/// <reference types="react" />
import { AllTableProps, HeaderData, StickyColumnStyle } from "./Table";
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

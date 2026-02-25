import React from "react";
import { BulkActionOptionProps } from "./ToolbarButton";
export interface BulkActionToolbarProps {
    selectedItems?: number;
    totalItems?: number;
    onClose?: (e: React.MouseEvent<SVGElement> | React.KeyboardEvent<SVGElement>) => void;
    options: BulkActionOptionProps[];
    showSelectedText?: boolean;
    maxWidth?: number;
    onClick?: (key?: string | React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLButtonElement>) => void;
    style?: React.CSSProperties;
    wrapperRef?: React.RefObject<HTMLElement>;
    "aria-label"?: string;
    testId?: string;
}
export declare const BulkActionToolbar: (props: BulkActionToolbarProps) => JSX.Element;
export declare const ToolbarSeparator: () => JSX.Element;

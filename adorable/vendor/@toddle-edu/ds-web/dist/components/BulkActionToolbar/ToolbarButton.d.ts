import React, { ReactElement } from "react";
export interface BulkActionOptionProps {
    key: string;
    label?: string;
    icon?: ReactElement;
    showLabel?: boolean;
    disabled?: boolean;
    isSubMenu?: boolean;
    hasDivider?: boolean;
    options?: BulkActionOptionProps[];
    children?: ReactElement;
    disabledTooltip?: string;
}
export interface ToolbarButtonProps extends BulkActionOptionProps {
    onClick: (key?: string | React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLButtonElement>) => void;
    testId?: string;
    optionKey?: string;
}
export declare const ToolbarButton: ({ key, icon, disabled, label, showLabel, hasDivider, isSubMenu, options, children, onClick, testId, optionKey, disabledTooltip, }: ToolbarButtonProps) => JSX.Element;

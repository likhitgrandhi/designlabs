import React from "react";
export interface MenuCheckboxProps {
    disabled?: boolean;
    isIndeterminate?: boolean;
    checkboxClassName?: string;
    isChecked?: boolean;
    style?: React.CSSProperties;
}
export declare const MenuCheckbox: {
    ({ disabled, isIndeterminate, isChecked, checkboxClassName, style, }: MenuCheckboxProps): JSX.Element;
    displayName: string;
};

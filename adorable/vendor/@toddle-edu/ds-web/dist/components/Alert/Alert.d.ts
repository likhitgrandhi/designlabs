import React from "react";
export interface AlertPropsV2 {
    type?: "info" | "error" | "warning" | "success";
    title?: string;
    message?: string;
    isClosable?: boolean;
    onClose?: React.MouseEventHandler;
    disabled?: boolean;
    isChecked?: boolean;
    onChange?: React.ChangeEventHandler;
    actionElement?: React.ReactElement;
    testId?: string;
    style?: React.CSSProperties;
    variant?: "inline" | "toast" | "banner";
    showIcon?: boolean;
    prefixIcon?: React.ReactElement;
    actionElementPosition?: "right" | "bottom";
    orientation?: "vertical" | "horizontal";
}
export declare const AlertV2: (props: AlertPropsV2) => JSX.Element;

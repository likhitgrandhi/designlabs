import React from "react";
import { Extends, SizeType } from "../../Utils/commonTypes";
declare type Type = "filled" | "outlined";
declare type Color = "neutral" | "teal" | "blue" | "violet" | "yellow" | "pink" | "orange" | "red" | "green" | "purple";
export interface TagPropsV2 {
    size?: Extends<SizeType, "large" | "medium" | "small">;
    color?: Color;
    children: React.ReactNode;
    prefix?: React.ReactElement<any, any>;
    onClose?: React.MouseEventHandler;
    onClick?: React.MouseEventHandler;
    shouldTruncate?: boolean;
    type?: Type;
    isDisabled?: boolean;
    isSelected?: boolean;
    shouldStopPropagation?: boolean;
    testId?: string;
    onCloseMouseDown?: React.MouseEventHandler;
    width?: string;
    maxWidth?: string;
    showTooltipArrow?: boolean;
    /**
     * @deprecated This prop is a private prop and should not be used.
     * used to show tooltip on children, required by rc-tooltip
     */
    onMouseEnter?: React.MouseEventHandler;
    /**
     * @deprecated This prop is a private prop and should not be used.
     * used to show tooltip on children, required by rc-tooltip
     */
    onMouseLeave?: React.MouseEventHandler;
    /**
     * @deprecated This prop is a private prop and should not be used.
     * used to show tooltip on children, required by rc-tooltip
     */
    onFocus?: React.FocusEventHandler;
    ["aria-label"]?: string;
    ["aria-labelledby"]?: string;
    ["aria-describedby"]?: string;
}
export declare const TagV2: (props: TagPropsV2) => JSX.Element;
export {};

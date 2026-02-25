import React from "react";
declare type ChipSizeType = "xx-small" | "x-small" | "small";
export interface ChipProps {
    children: React.ReactElement | string;
    icon?: React.ReactElement;
    disabled?: boolean;
    isClosable?: boolean;
    size?: ChipSizeType;
    onClose?: React.MouseEventHandler;
    testId?: string;
    "aria-label"?: string;
}
export declare const Chip: (props: ChipProps) => JSX.Element;
export {};

import React from "react";
import { AvatarSizesV2 } from "./Avatar";
export interface AvatarGroupPropsV2 {
    max?: number;
    theme?: "light" | "dark";
    shape?: "circle" | "square";
    size?: AvatarSizesV2;
    iconType?: "group" | "individual";
    children: React.ReactNode;
    showTooltip?: boolean;
    onClick?: React.MouseEventHandler;
    disabled?: boolean;
    ["aria-label"]?: string;
}
export declare const AvatarGroupV2: (props: AvatarGroupPropsV2) => JSX.Element;

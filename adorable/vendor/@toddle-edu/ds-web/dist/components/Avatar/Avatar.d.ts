import React, { ReactElement } from "react";
import { SizeType, Extends } from "../../Utils/commonTypes";
export declare type AvatarSizesV2 = Extends<SizeType, "xxx-small" | "xx-small" | "x-small" | "small" | "medium" | "large" | "x-large">;
export declare const SizeClassMappingV2: {
    "x-large": string;
    large: string;
    medium: string;
    small: string;
    "x-small": string;
    "xx-small": string;
    "xxx-small": string;
};
export declare type AvatarColorsV2 = "violet" | "blue" | "yellow" | "pink" | "teal" | "purple" | "green" | "orange" | "red" | "neutral";
export interface AvatarPropsV2 {
    theme?: "light" | "dark";
    shape?: "circle" | "square";
    size?: AvatarSizesV2;
    color?: AvatarColorsV2;
    iconType?: "group" | "individual" | "icon";
    className?: string;
    name?: string;
    src?: string;
    icon?: ReactElement;
    children?: React.ReactElement;
    useSingleInitial?: boolean;
    id?: string;
    showSpecialCharacters?: boolean;
    disabled?: boolean;
    ["aria-label"]?: string;
    ["aria-hidden"]?: boolean;
}
export declare const AvatarV2: {
    (props: AvatarPropsV2): JSX.Element;
    displayName: string;
};

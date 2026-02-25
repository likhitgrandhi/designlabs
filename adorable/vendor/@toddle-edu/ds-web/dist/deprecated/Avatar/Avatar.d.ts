import React from "react";
import { SizeType, Extends, WithDsVersionProp } from "../../Utils/commonTypes";
import { AvatarPropsV2 } from "../../components/Avatar";
export declare type AvatarSizes = Extends<SizeType, "x-small" | "small" | "x-large" | "medium" | "xx-small" | "xxx-small">;
export declare const SizeClassMapping: {
    "x-large": string;
    medium: string;
    small: string;
    "x-small": string;
    "xx-small": string;
    "xxx-small": string;
};
export declare type AvatarColors = "neutral" | "violet" | "blue" | "yellow" | "pink" | "teal";
export interface AvatarProps {
    shade?: "light" | "dark";
    shape?: "circle" | "square";
    size?: AvatarSizes;
    color?: AvatarColors;
    iconType?: "group" | "individual";
    className?: string;
    name?: string;
    src?: string;
    children?: React.ReactElement;
    useSingleInitial?: boolean;
    id?: string;
    showSpecialCharacters?: boolean;
    ["aria-label"]?: string;
    ["aria-hidden"]?: boolean;
}
export interface LegacyAvatarProps extends AvatarProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the AvatarV2 component instead.
     */
    _legacy_shade?: "light" | "dark";
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the AvatarV2 component instead.
     */
    _legacy_size?: AvatarSizes;
}
declare const AvatarSelector: {
    (props: (AvatarProps | LegacyAvatarProps | AvatarPropsV2) & WithDsVersionProp): JSX.Element;
    displayName: string;
};
export { AvatarSelector as Avatar };

import React from "react";
import { SizeType, Extends, WithDsVersionProp } from "../../Utils/commonTypes";
import { AvatarGroupPropsV2 } from "../../components/Avatar";
export interface AvatarGroupProps {
    max?: number;
    shade?: "light" | "dark";
    shape?: "circle" | "square";
    size?: Extends<SizeType, "x-small" | "small" | "medium" | "x-large">;
    iconType?: "group" | "individual";
    children: React.ReactNode;
    showTooltip?: boolean;
    onClick?: React.MouseEventHandler;
    ["aria-label"]?: string;
}
export interface LegacyAvatarGroupProps extends AvatarGroupProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the AvatarGroupV2 component instead.
     */
    _legacy_shade?: "light" | "dark";
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the AvatarGroupV2 component instead.
     */
    _legacy_size?: Extends<SizeType, "x-small" | "small" | "medium" | "x-large">;
}
declare const AvatarGroupSelector: {
    (props: (AvatarGroupProps | LegacyAvatarGroupProps | AvatarGroupPropsV2) & WithDsVersionProp): JSX.Element;
    displayName: string;
};
export { AvatarGroupSelector as AvatarGroup };

import React from "react";
import { Extends, SizeType, WithDsVersionProp } from "../../Utils/commonTypes";
import { BadgeV2Props } from "../../components/Badge";
export declare type NumericVariantType = "notifications" | "inverted" | "filter" | "subtle";
declare type IconVariantType = "critical" | "dark" | "informative" | "success" | "warning";
declare type DotVariantType = "active" | "default";
declare type DotColorVariantType = "critical" | "success" | "warning" | "informative";
interface CommonBadgeProps {
    type?: "numeric" | "dot" | "icon";
    placement?: "topRight" | "topLeft" | "bottomRight" | "bottomLeft" | "left";
    offset?: number[];
    children?: React.ReactElement;
    containerStyle?: React.CSSProperties;
    ["aria-hidden"]?: boolean;
}
declare type NumericBadgeProps = {
    variant?: NumericVariantType;
    size?: Extends<SizeType, "medium" | "large">;
    value?: number;
    showZero?: boolean;
    disabled?: boolean;
    iconProps?: object;
};
declare type IconBadgeProps = {
    variant?: IconVariantType;
    icon?: React.ReactElement;
};
declare type DotBadgeProps = {
    variant?: DotVariantType;
    color?: DotColorVariantType;
    size?: Extends<SizeType, "medium" | "large" | "x-large">;
    shouldAnimateActiveDotBadge?: boolean;
};
export declare type BadgeProps = CommonBadgeProps & (NumericBadgeProps | IconBadgeProps | DotBadgeProps);
export declare type AllBadgeProps = CommonBadgeProps & NumericBadgeProps & IconBadgeProps & DotBadgeProps;
export interface LegacyBadgeProps extends AllBadgeProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the BadgeV2 component instead.
     */
    _legacy_size?: Extends<SizeType, "medium" | "large" | "x-large">;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the BadgeV2 component instead.
     */
    _legacy_variant?: NumericVariantType | DotVariantType | IconVariantType;
}
declare const BadgeSelector: (props: (BadgeProps | LegacyBadgeProps | BadgeV2Props) & WithDsVersionProp) => JSX.Element;
export { BadgeSelector as Badge };

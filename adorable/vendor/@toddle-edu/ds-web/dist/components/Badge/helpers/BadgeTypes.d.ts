/// <reference types="react" />
import { Extends, SizeType, PressedKeyType } from "../../../Utils/commonTypes";
export declare type NumericVariantV2Type = "notifications" | "dark" | "subtle";
export declare type IconVariantV2Type = "critical" | "dark" | "informative" | "success" | "warning";
export declare type DotVariantV2Type = "active" | "default";
export declare type DotColorVariantV2Type = "critical" | "success" | "warning" | "informative";
export interface CommonBadgeV2Props {
    type?: "numeric" | "dot" | "icon" | "shortcut";
    placement?: "topRight" | "topLeft" | "bottomRight" | "bottomLeft" | "left";
    offset?: number[];
    children?: React.ReactElement;
    containerStyle?: React.CSSProperties;
    ["aria-hidden"]?: boolean;
}
export declare type NumericBadgeV2Props = {
    variant?: NumericVariantV2Type;
    size?: Extends<SizeType, "x-small" | "xx-small" | "xxx-small">;
    value?: number;
    showZero?: boolean;
    disabled?: boolean;
    iconProps?: object;
    shape?: "square" | "circle";
};
export declare type ShortcutBadgeProps = {
    size?: Extends<SizeType, "x-small" | "xx-small" | "xxx-small">;
    value?: number | string;
    disabled?: boolean;
    shortcut?: PressedKeyType;
    shape?: "square" | "circle";
};
export declare type IconBadgeV2Props = {
    variant?: IconVariantV2Type;
    icon?: React.ReactElement;
};
export declare type DotBadgeV2Props = {
    variant?: DotVariantV2Type;
    color?: DotColorVariantV2Type;
    size?: Extends<SizeType, "xxx-small" | "xx-small" | "x-small">;
    shouldAnimateActiveDotBadge?: boolean;
};

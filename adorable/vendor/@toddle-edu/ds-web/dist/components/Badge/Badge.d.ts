/// <reference types="react" />
import { CommonBadgeV2Props, DotBadgeV2Props, IconBadgeV2Props, NumericBadgeV2Props, ShortcutBadgeProps } from "./helpers/BadgeTypes";
export declare type BadgeV2Props = CommonBadgeV2Props & (NumericBadgeV2Props | IconBadgeV2Props | DotBadgeV2Props | ShortcutBadgeProps);
export declare type AllBadgeV2Props = CommonBadgeV2Props & NumericBadgeV2Props & ShortcutBadgeProps & IconBadgeV2Props & DotBadgeV2Props;
export declare const BadgeV2: (props: BadgeV2Props & ShortcutBadgeProps & {
    variant?: string;
}) => JSX.Element;

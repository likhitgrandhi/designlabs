import { ReactElement, Ref, RefAttributes } from "react";
import { SystemIconProps } from "@toddle-edu/ds-icons";
import { AvatarPropsV2 } from "../components/Avatar";
export declare type Extends<T, U extends T> = U;
export declare type ThemeType = "light" | "dark";
export declare type ModeType = "view" | "edit";
export declare type UploadType = "image" | "video";
export declare type TableHeaderThemeType = "light" | "dark" | "subtle";
export declare type TableV2HeaderThemeType = "light" | "subtle";
export declare type AspectRatioType = "1:1" | "16:9" | "4:3";
export declare type PrefixSizeType = "small" | "large";
export declare type WithDsVersionProp = {
    dsVersion?: "1.0" | "2.0";
};
export declare type PressedKeyType = {
    code: string;
    shiftKey?: boolean;
    altKey?: boolean;
    ctrlKey?: boolean;
    metaKey?: boolean;
};
export declare type ShortcutPropType = {
    code: string;
    shiftKey?: boolean;
    altKey?: boolean;
    ctrlKey?: boolean;
    metaKey?: boolean;
    label: string;
};
export declare type SizeType = "xx-large" | "x-large" | "large" | "medium" | "small" | "x-small" | "xx-small" | "xxx-small";
export declare type ButtonVariant = "primary" | "progressive" | "destructive" | "outlined" | "dismissive" | "outlined-subtle" | "plain" | "on" | "inline" | "inline-subtle" | "inline-progressive" | "inline-destructive" | "toddle-buddy" | "plain-default" | "plain-subtle" | "dark" | "link" | "link-progressive" | "link-warning" | "link-destructive";
export declare type ButtonSizeType = Extends<SizeType, "small" | "medium" | "large">;
export declare type ButtonVariantType = ButtonVariant;
export declare type ButtonSizeMapType = Record<ButtonSizeType, string>;
export declare type variantTypeRecord = Record<ButtonVariantType, string>;
export declare type ButtonVariantMapType = Record<ThemeType, variantTypeRecord>;
export declare type IconButtonSizeType = Extends<SizeType, "xxx-small" | "xx-small" | "x-small" | "small" | "medium" | "large">;
export declare type IconDisclosureButtonSizeType = Extends<SizeType, "small" | "medium" | "large" | "x-small">;
export declare type IconButtonVariantType = Extends<ButtonVariant, "primary" | "progressive" | "destructive" | "outlined" | "dismissive" | "outlined-subtle" | "plain" | "on" | "toddle-buddy" | "plain-default" | "plain-subtle" | "dark"> | "neutral";
export declare type IconButtonVariantTypeRecord = Record<IconButtonVariantType, string>;
export declare type SplitButtonVariantType = Extends<ButtonVariant, "primary" | "destructive" | "progressive" | "outlined" | "dismissive" | "outlined-subtle">;
export declare type SplitButtonVariantMapType = Record<SplitButtonVariantType, string>;
export declare type IconButtonSizeMapType = Record<IconButtonSizeType, string>;
export declare type IconButtonVariantMapType = Record<ThemeType, IconButtonVariantTypeRecord>;
export declare type StyleMap = Record<string, React.CSSProperties>;
export declare type PrefixIconType = React.ReactElement<SystemIconProps | AvatarPropsV2, React.ComponentType<SystemIconProps | AvatarPropsV2>>;
export interface DOMRefValue<T extends HTMLElement = HTMLElement> {
    UNSAFE_getDOMNode(): T | null;
}
export interface FocusableRefValue<T extends HTMLElement = HTMLElement, D extends HTMLElement = T> extends DOMRefValue<D> {
    focus(): void;
}
export declare type DOMRef<T extends HTMLElement = HTMLElement> = Ref<DOMRefValue<T>>;
export declare type FocusableRef<T extends HTMLElement = HTMLElement> = Ref<FocusableRefValue<T>>;
export interface RefObject<T> {
    current: T;
}
declare function forwardRef<T, P = {}>(render: (props: P, ref: Ref<T>) => ReactElement | null): (props: P & RefAttributes<T>) => ReactElement | null;
export interface FocusableElement extends Element, HTMLOrSVGElement {
}
export declare type forwardRefType = typeof forwardRef;
export declare type PickerPlacement = "bottomLeft" | "bottomRight" | "topLeft" | "topRight";
export {};

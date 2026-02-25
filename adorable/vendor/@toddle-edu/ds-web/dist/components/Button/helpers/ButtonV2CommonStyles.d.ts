import { ButtonSize } from "./ButtonSize";
export declare type ButtonV2VariantType = "primary" | "neutral" | "progressive" | "destructive";
export declare type ButtonType = "fill" | "outlined" | "plain" | "inline";
export declare type IconButtonType = "fill" | "outlined" | "plain";
declare type ButtonClassesMapType = {
    [Variant in ButtonV2VariantType | "toddle-buddy"]: {
        [Type in ButtonType]: string;
    };
};
declare type iconButtonClassesMapType = {
    [Variant in ButtonV2VariantType]: {
        [Type in IconButtonType]: string;
    };
};
export declare const buttonClassMap: ButtonClassesMapType;
export declare const buttonClassMapDisabled: Record<ButtonType, string>;
export declare const buttonClassMapActivated: ButtonClassesMapType;
export declare const buttonTypographyMap: Record<ButtonSize, string>;
export declare const iconVariantMapForButton: ButtonClassesMapType;
export declare const iconVariantMapForButtonActivated: ButtonClassesMapType;
export declare const iconButtonV2ClassMap: iconButtonClassesMapType;
export declare const iconButtonV2ClassMapActivated: iconButtonClassesMapType;
export declare const iconButtonV2ClassMapDisabled: Record<IconButtonType, string>;
export declare const iconVariantForIconButtonV2: iconButtonClassesMapType;
export declare const iconVariantForIconButtonV2Activated: iconButtonClassesMapType;
export {};

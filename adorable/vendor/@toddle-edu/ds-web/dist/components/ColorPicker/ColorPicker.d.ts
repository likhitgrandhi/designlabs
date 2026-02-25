import { IconButtonType } from "../Button";
import React from "react";
import { ColorObjectTypeV3 } from "./Util/constants";
import { ThemeType } from "../../Utils/commonTypes";
import { SystemIconProps } from "@toddle-edu/ds-icons";
import { LabelProps } from "../Label";
declare type ColorPaletteType = "visual" | "text" | "full" | "rte";
declare type TextPaletteTheme = "extralight" | "light" | "dark";
export interface ColorPickerPropsV3 extends LabelProps {
    type?: IconButtonType;
    isCompact?: boolean;
    colorPalette?: ColorPaletteType;
    textPaletteThemes?: TextPaletteTheme[];
    theme?: ThemeType;
    disabled?: boolean;
    allowNoColor?: boolean;
    overlayClass?: string;
    testId?: string;
    className?: string;
    selectedColor?: string | null;
    onColorChange?: (value: ColorObjectTypeV3) => void;
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
    ["aria-label"]?: string;
    ["aria-labelledby"]?: string;
    _internalPropChildren?: React.ReactElement;
}
export declare const MinusSquareOutlined: ({ theme, className }: SystemIconProps) => JSX.Element;
export declare const ColorPickerV3: {
    (props: ColorPickerPropsV3): JSX.Element;
    displayName: string;
};
export {};

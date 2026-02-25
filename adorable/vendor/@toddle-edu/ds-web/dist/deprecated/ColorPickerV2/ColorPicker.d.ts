import { IconButtonType } from "../../components/Button";
import React from "react";
import { ColorObjectTypeV2 } from "./Util/constants";
import { ThemeType } from "../../Utils/commonTypes";
import { SystemIconProps } from "@toddle-edu/ds-icons";
import { LabelProps } from "../../components/Label";
export interface ColorPickerPropsV2 extends LabelProps {
    type?: IconButtonType;
    isCompact?: boolean;
    colorPalette?: ColorObjectTypeV2[];
    theme?: ThemeType;
    disabled?: boolean;
    allowNoColor?: boolean;
    overlayClass?: string;
    testId?: string;
    className?: string;
    selectedColor?: string | null;
    onColorChange?: (value: ColorObjectTypeV2) => void;
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
    ["aria-label"]?: string;
    ["aria-labelledby"]?: string;
    _internalPropChildren?: React.ReactElement;
}
export declare const MinusSquareOutlined: ({ theme, className }: SystemIconProps) => JSX.Element;
export declare const ColorPickerV2: {
    (props: ColorPickerPropsV2): JSX.Element;
    displayName: string;
};

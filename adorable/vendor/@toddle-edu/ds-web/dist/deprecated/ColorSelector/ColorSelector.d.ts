import React from "react";
import { TextInputProps } from "../../deprecated/TextInput";
import { ColorPickerProps } from "../../deprecated/ColorPicker";
export interface ColorSelectorProps extends TextInputProps, Omit<ColorPickerProps, "size"> {
    size?: "large" | "x-large";
    onColorChange?: (value: any) => void;
    onInputChange?: React.ChangeEventHandler<HTMLElement>;
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
}
export declare const ColorSelector: {
    ({ size, disabled, colorPalette, value, onInputChange, selectedColor, onColorChange, allowNoColor, getPopupContainer, lang, testId, ...rest }: ColorSelectorProps): JSX.Element;
    displayName: string;
};

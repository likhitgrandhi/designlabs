/// <reference types="react" />
import { ColorObjectType } from "./Util/constants";
import { ButtonVariantType, Extends, SizeType, WithDsVersionProp } from "../../Utils/commonTypes";
import { ColorPickerPropsV2 } from "../ColorPickerV2";
import { ColorPickerPropsV3 } from "../../components/ColorPicker";
export interface ColorPickerProps {
    size?: Extends<SizeType, "small" | "medium">;
    selectedColor: string | null;
    colorPalette?: ColorObjectType[];
    disabled?: boolean;
    variant?: ButtonVariantType;
    overlayClass?: string;
    allowNoColor?: boolean;
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
    onColorChange?: (value: ColorObjectType) => void;
    shape?: "circle" | "square" | undefined;
    className?: string;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    testId?: string;
}
export interface LegacyColorPickerProps extends ColorPickerProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the ColorPickerV2 component instead.
     */
    _legacy_size?: Extends<SizeType, "small" | "medium">;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the ColorPickerV2 component instead.
     */
    _legacy_variant?: ButtonVariantType;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the ColorPickerV2 component instead.
     */
    _legacy_shape?: "circle" | "square" | undefined;
}
declare const ColorPickerSelector: (props: (ColorPickerProps | LegacyColorPickerProps | ColorPickerPropsV2 | ColorPickerPropsV3) & WithDsVersionProp & {
    useNewV2?: boolean;
}) => JSX.Element;
export { ColorPickerSelector as ColorPicker };

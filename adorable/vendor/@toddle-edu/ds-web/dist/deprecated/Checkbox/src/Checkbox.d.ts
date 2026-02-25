import React from "react";
import { SizeType, Extends, ThemeType, WithDsVersionProp } from "../../../Utils/commonTypes";
import { CheckboxPropsV2 } from "../../../components/Checkbox";
interface CheckboxColor {
    background?: string;
    hover?: string;
}
export interface CheckboxProps {
    onChange?: React.ChangeEventHandler<HTMLElement>;
    disabled?: boolean;
    size?: Extends<SizeType, "x-small" | "xx-small" | "xxx-small">;
    isIndeterminate?: boolean;
    style?: React.CSSProperties;
    className?: string;
    inputClassName?: string;
    labelClassName?: string;
    checkboxWrapperClassName?: string;
    isChecked?: boolean;
    children?: React.ReactNode;
    testId?: string;
    onClick?: React.MouseEventHandler<HTMLElement>;
    shouldStopPropagation?: boolean;
    color?: CheckboxColor;
    tickVariant?: ThemeType;
    borderVariant?: "default" | "subtle";
    required?: boolean;
    ["aria-labelledby"]?: string;
    ["aria-label"]?: string;
    ["aria-describedby"]?: string;
    ["aria-hidden"]?: boolean;
}
export interface LegacyCheckboxProps extends CheckboxProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the ButtonV2 component instead.
     */
    _legacy_size?: Extends<SizeType, "x-small" | "xx-small" | "xxx-small">;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the ButtonV2 component instead.
     */
    _legacy_tickVariant?: ThemeType;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the ButtonV2 component instead.
     */
    _legacy_borderVariant?: "default" | "subtle";
}
declare const CheckboxSelector: React.ForwardRefExoticComponent<((CheckboxPropsV2 | CheckboxProps | LegacyCheckboxProps) & WithDsVersionProp) & React.RefAttributes<HTMLInputElement>>;
export { CheckboxSelector as Checkbox };

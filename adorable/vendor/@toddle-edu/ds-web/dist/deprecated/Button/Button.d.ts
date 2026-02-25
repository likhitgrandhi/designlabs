import React from "react";
import { ButtonVariantType, ButtonSizeType, ThemeType, WithDsVersionProp, PressedKeyType } from "../../Utils/commonTypes";
import { ButtonPropsV2, ButtonType } from "../../components/Button";
export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
    size?: ButtonSizeType;
    variant?: ButtonVariantType;
    icon?: React.ReactElement;
    isFullWidth?: boolean;
    isActivated?: boolean;
    rightIcon?: React.ReactElement;
    testId?: string;
    shouldStopPropagation?: boolean;
    theme?: ThemeType;
    type?: ButtonType;
    shortcut?: PressedKeyType;
}
export interface LegacyButtonProps extends ButtonProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the ButtonV2 component instead.
     */
    _legacy_size?: ButtonSizeType;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the ButtonV2 component instead.
     */
    _legacy_variant?: ButtonVariantType;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the ButtonV2 component instead.
     */
    _legacy_theme?: ThemeType;
}
declare const ButtonSelector: React.ForwardRefExoticComponent<((ButtonPropsV2 | ButtonProps | LegacyButtonProps) & WithDsVersionProp) & React.RefAttributes<HTMLButtonElement>>;
export { ButtonSelector as Button };

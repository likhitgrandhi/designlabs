import React from "react";
import { IconButtonSizeType, IconButtonVariantType, ThemeType, WithDsVersionProp, PressedKeyType } from "../../Utils/commonTypes";
import { IconButtonType } from "../../components/Button";
export interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
    size?: IconButtonSizeType;
    variant?: IconButtonVariantType;
    icon: React.ReactElement;
    isFullWidth?: boolean;
    isActivated?: boolean;
    testId?: string;
    shouldStopPropagation?: boolean;
    theme?: ThemeType;
    isCompact?: boolean;
    type?: IconButtonType;
    badgeProps?: {
        value?: number;
        showZero?: boolean;
        shape?: "circle" | "square";
    };
    shortcut?: PressedKeyType;
}
export interface LegacyIconButtonProps extends IconButtonProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the IconButtonV2 component instead.
     */
    _legacy_size?: IconButtonSizeType;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the IconButtonV2 component instead.
     */
    _legacy_variant?: IconButtonVariantType;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the IconButtonV2 component instead.
     */
    _legacy_theme?: ThemeType;
}
declare const IconButtonSelector: React.ForwardRefExoticComponent<((IconButtonProps | LegacyIconButtonProps) & WithDsVersionProp) & React.RefAttributes<HTMLButtonElement>>;
export { IconButtonSelector as IconButton };

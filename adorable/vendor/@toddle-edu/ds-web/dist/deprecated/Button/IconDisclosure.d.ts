import React from "react";
import { IconDisclosureButtonSizeType, IconButtonVariantType, ThemeType, WithDsVersionProp, PressedKeyType } from "../../Utils/commonTypes";
import { IconButtonType, IconDisclosurePropsV2 } from "../../components/Button";
import { NumericBadgeV2Props } from "../../components/Badge";
export interface IconDisclosureProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
    size?: IconDisclosureButtonSizeType;
    variant?: IconButtonVariantType;
    icon?: React.ReactElement;
    isActivated?: boolean;
    testId?: string;
    shouldStopPropagation?: boolean;
    theme?: ThemeType;
    isCompact?: boolean;
    type?: IconButtonType;
    shortcut?: PressedKeyType;
    badgeProps?: NumericBadgeV2Props;
}
export interface LegacyIconDisclosureProps extends IconDisclosureProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the ButtonDisclosureV2 component instead.
     */
    _legacy_variant?: IconButtonVariantType;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the ButtonDisclosureV2 component instead.
     */
    _legacy_theme?: ThemeType;
}
declare const IconDisclosureSelector: React.ForwardRefExoticComponent<((IconDisclosurePropsV2 | IconDisclosureProps | LegacyIconDisclosureProps) & WithDsVersionProp) & React.RefAttributes<HTMLButtonElement>>;
export { IconDisclosureSelector as IconDisclosure };

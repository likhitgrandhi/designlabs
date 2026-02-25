import React from "react";
import { ButtonProps } from "./Button";
import { ButtonSizeType, ButtonVariantType, ThemeType, WithDsVersionProp } from "../../Utils/commonTypes";
import { ButtonPropsV2 } from "../../components/Button";
export interface LegacyButtonDisclosurProps extends ButtonProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the ButtonDisclosureV2 component instead.
     */
    _legacy_size?: ButtonSizeType;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the ButtonDisclosureV2 component instead.
     */
    _legacy_variant?: ButtonVariantType;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the ButtonDisclosureV2 component instead.
     */
    _legacy_theme?: ThemeType;
}
declare const ButtonDisclosureSelector: React.ForwardRefExoticComponent<((ButtonPropsV2 | ButtonProps | LegacyButtonDisclosurProps) & WithDsVersionProp) & React.RefAttributes<HTMLButtonElement>>;
export { ButtonDisclosureSelector as ButtonDisclosure };

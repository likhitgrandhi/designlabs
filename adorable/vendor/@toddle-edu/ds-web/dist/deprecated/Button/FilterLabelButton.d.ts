import React from "react";
import { ButtonProps } from "./Button";
import { ButtonSizeType, ButtonVariantType, ThemeType, WithDsVersionProp } from "../../Utils/commonTypes";
import { FilterLabelButtonV2Props } from "../../components/Button";
export interface FilterLabelButtonProps extends ButtonProps {
    label: string;
    labelValue: string | string[];
    labelStyle?: React.CSSProperties;
}
export interface LegacyFilterLabelButtonProps extends FilterLabelButtonProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the FilterLabelButtonV2 component instead.
     */
    _legacy_size?: ButtonSizeType;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the FilterLabelButtonV2 component instead.
     */
    _legacy_variant?: ButtonVariantType;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the FilterLabelButtonV2 component instead.
     */
    _legacy_theme?: ThemeType;
}
declare const FilterLabelButtonSelector: React.ForwardRefExoticComponent<((FilterLabelButtonV2Props | FilterLabelButtonProps | LegacyFilterLabelButtonProps) & WithDsVersionProp) & React.RefAttributes<HTMLButtonElement>>;
export { FilterLabelButtonSelector as FilterLabelButton };

import React from "react";
import { SideNavigationOptionInterface, SideNavigationProps, SideNavigationV2Props } from "../../components/SideNavigation";
import { WithDsVersionProp } from "../../Utils/commonTypes";
import { SideNavigationThemeType } from "../../components/SideNavigation/commonHelpers";
export interface OptionComponentProps {
    option: SideNavigationOptionInterface;
    theme?: SideNavigationThemeType;
    onClick?: (key: string) => void;
    selectedOptionKey?: string;
    isParentDisabled?: boolean;
    parentHasCheckbox?: boolean;
    isInSliderSubmenu?: boolean;
    options?: any;
    rootKey: string;
    testId?: string;
}
export interface LegacySideNavigationProps extends SideNavigationProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the SideNavigationV2 component instead.
     */
    _legacy_containerStyle?: React.CSSProperties;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the SideNavigationV2 component instead.
     */
    _legacy_isResizable?: boolean;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the SideNavigationV2 component instead.
     */
    _legacy_children?: React.ReactElement;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the SideNavigationV2 component instead.
     */
    _legacy_options?: SideNavigationOptionInterface[];
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the SideNavigationV2 component instead.
     */
    _legacy_title?: string;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the SideNavigationV2 component instead.
     */
    _legacy_theme?: SideNavigationThemeType;
}
declare const SideNavigationSelector: React.ForwardRefExoticComponent<((SideNavigationV2Props | SideNavigationProps | LegacySideNavigationProps) & WithDsVersionProp) & React.RefAttributes<HTMLDivElement>>;
export { SideNavigationSelector as SideNavigation };

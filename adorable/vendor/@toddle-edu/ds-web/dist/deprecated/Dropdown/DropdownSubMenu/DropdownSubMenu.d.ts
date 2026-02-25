import React from "react";
import { SubMenuProps } from "antd";
import { DropdownSubMenuProps as DropdownSubMenuPropsV2 } from "../../../components/Dropdown";
import { WithDsVersionProp } from "../../../Utils/commonTypes";
export interface DropdownSubMenuProps extends SubMenuProps {
    hasMultilineOptions: boolean;
    itemTitleContainerStyle: React.CSSProperties;
    subText?: string;
    disabledTooltip?: React.ReactElement | string;
    tooltipPlacement?: string;
}
declare const DropdownSubMenuSelector: (props: DropdownSubMenuProps & DropdownSubMenuPropsV2 & WithDsVersionProp) => JSX.Element;
export { DropdownSubMenuSelector as DropdownSubMenu };

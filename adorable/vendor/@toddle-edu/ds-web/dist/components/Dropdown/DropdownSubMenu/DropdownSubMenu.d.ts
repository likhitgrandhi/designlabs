import React from "react";
import { SubMenuProps } from "antd";
import { PrefixSizeType } from "../../../Utils/commonTypes";
export interface DropdownSubMenuProps extends SubMenuProps {
    hasMultilineOptions: boolean;
    itemTitleContainerStyle: React.CSSProperties;
    subText?: string;
    disabledTooltip?: React.ReactElement | string;
    tooltipPlacement?: string;
    size?: "small" | "medium" | "large";
    icon?: React.ReactElement;
    iconSize?: PrefixSizeType;
    labelSuffix?: React.ReactElement;
    getTooltipContainer?: (triggerNode: HTMLElement) => HTMLElement;
}
export declare function DropdownSubMenu({ children, disabled, title, icon, subText, hasMultilineOptions, itemTitleContainerStyle, disabledTooltip, tooltipPlacement, size, iconSize, labelSuffix, getTooltipContainer, ...rest }: DropdownSubMenuProps): JSX.Element;

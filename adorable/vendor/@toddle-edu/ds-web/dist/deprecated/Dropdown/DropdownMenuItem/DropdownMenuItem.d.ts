import React from "react";
import { MenuItemProps } from "antd";
import { DropdownMenuItemProps as DropdownMenuItemV2Props } from "../../../components/Dropdown";
import { WithDsVersionProp } from "../../../Utils/commonTypes";
export interface DropdownMenuItemProps extends MenuItemProps {
    isDestructive?: boolean;
    icon?: React.ReactElement<any, any>;
    customTestId?: string;
    dropdownName?: string;
    disabledTooltip?: React.ReactElement | string;
    hasMultilineOptions?: boolean;
    itemTitleContainerStyle?: React.CSSProperties;
    subText?: string;
    isArchived?: boolean;
    nextOption?: DropdownMenuItemProps | null;
    tooltipPlacement?: string;
    suffix?: React.ReactElement | string;
    testId?: string;
}
declare const DropdownMenuItemSelector: (props: DropdownMenuItemProps & DropdownMenuItemV2Props & WithDsVersionProp) => JSX.Element;
export { DropdownMenuItemSelector as DropdownMenuItem };

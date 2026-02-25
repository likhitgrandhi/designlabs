import React from "react";
import { MenuProps } from "antd";
import { DropdownMenuV2Props } from "../../../components/Dropdown";
import { WithDsVersionProp } from "../../../Utils/commonTypes";
export interface OptionInterface {
    isSubMenu?: boolean;
    isDivider?: boolean;
    isItemGroup?: boolean;
    isDestructive?: boolean;
    customTestId?: string;
    disabled?: boolean;
    disabledTooltip?: React.ReactElement | string;
    icon?: React.ReactElement;
    key: string;
    label?: string;
    options?: OptionInterface[];
    subText?: string;
    customOverlay?: React.ReactElement;
    isArchived?: boolean;
    tooltipPlacement?: string;
    suffix?: React.ReactElement | string;
    placeholder?: string;
}
export interface DropdownMenuProps extends MenuProps {
    options?: OptionInterface[];
    showSelection?: boolean;
    dropdownName?: string;
    selectionType?: "radio" | "tick";
    testId?: string;
    value?: string;
    shouldStopPropagation?: boolean;
    hasMultilineOptions?: boolean;
    itemTitleContainerStyle?: React.CSSProperties;
    isSearchEnabled?: boolean;
    noResultLabel?: string;
    onSearchTextChange?: (value: string) => void;
    loader?: React.ReactElement;
    focusOverlay?: boolean;
    isVisible?: boolean;
    triggerSubmenuOnClick?: boolean;
    overlayHeight?: string;
}
declare const DropdownMenuSelector: (props: (DropdownMenuProps | DropdownMenuV2Props) & WithDsVersionProp) => JSX.Element;
export { DropdownMenuSelector as DropdownMenu };

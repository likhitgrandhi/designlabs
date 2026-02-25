import React from "react";
import { MenuItemProps } from "antd";
import { PrefixSizeType, ShortcutPropType } from "../../../Utils/commonTypes";
export interface DropdownMenuItemProps extends MenuItemProps {
    isDestructive?: boolean;
    icon?: React.ReactElement;
    customTestId?: string;
    dropdownName?: string;
    disabledTooltip?: React.ReactElement | string;
    hasMultilineOptions?: boolean;
    isMatchingTextEnabled?: boolean;
    itemTitleContainerStyle?: React.CSSProperties;
    searchText?: string;
    subText?: string;
    isArchived?: boolean;
    nextOption?: DropdownMenuItemProps | null;
    tooltipPlacement?: string;
    size?: "small" | "medium" | "large";
    suffix?: React.ReactElement | string;
    testId?: string;
    shortcut?: ShortcutPropType;
    iconSize?: PrefixSizeType;
    labelSuffix?: React.ReactElement;
    getTooltipContainer?: (triggerNode: HTMLElement) => HTMLElement;
}
export declare function DropdownMenuItem(props: DropdownMenuItemProps): JSX.Element;

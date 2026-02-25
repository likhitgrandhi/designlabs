import React from "react";
import { DropDownProps } from "antd";
import { ChecklistOverlayProps } from "./ChecklistOverlay/ChecklistOverlay";
export interface ChecklistDropdownProps extends Omit<DropDownProps, "overlay">, ChecklistOverlayProps {
    children: React.ReactElement;
    scrollContainerRef?: any;
    testId?: string;
    lang?: string;
    hasMultilineOptions?: boolean;
    size?: "small" | "medium" | "large";
    noResultDescription?: string;
    isVirtualized?: boolean;
    /**
     * Width of the checklist container in pixels.
     * Only applicable when isVirtualized is true.
     * @default 320
     */
    width?: number;
}
declare function ChecklistDropdown(props: ChecklistDropdownProps): JSX.Element;
export { ChecklistDropdown };

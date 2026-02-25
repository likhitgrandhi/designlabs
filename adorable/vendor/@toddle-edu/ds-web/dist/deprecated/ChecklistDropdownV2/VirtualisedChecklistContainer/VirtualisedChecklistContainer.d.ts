/**
 * VirtualizedChecklistContainer
 *
 * Implements virtualization to efficiently render large checklist options by only
 * rendering visible items in the viewport. This prevents performance degradation and memory issues
 * when handling large datasets with nested groups, dividers, and custom prefix elements.
 */
import React from "react";
import { ChecklistOverlayProps } from "../ChecklistOverlay/ChecklistOverlay";
export interface ChecklistContainerProps extends Omit<ChecklistOverlayProps, "isSearchEnabled" | "primaryButtonLabel" | "secondaryButtonLabel" | "checklistLabel" | "isConfirmation" | "onSearchTextChange"> {
    searchText?: string;
    allOptionPrefix?: React.ReactElement;
    checklistContainerId?: string;
    noResultDescription?: string;
    t: (key: string) => string;
    /**
     * Width of the checklist container in pixels.
     * @default 320
     */
    width?: number;
}
declare function VirtualizedChecklistContainer(props: Readonly<ChecklistContainerProps>): JSX.Element;
export { VirtualizedChecklistContainer };

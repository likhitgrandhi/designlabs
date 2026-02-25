import React from "react";
import { ChecklistOverlayProps } from "../ChecklistOverlay/ChecklistOverlay";
export declare type ChecklistDropdownSizes = "small" | "medium" | "large";
export interface ChecklistContainerProps extends Omit<ChecklistOverlayProps, "isSearchEnabled" | "primaryButtonLabel" | "secondaryButtonLabel" | "checklistLabel" | "isConfirmation" | "onSearchTextChange"> {
    searchText?: string;
    isMatchingTextEnabled?: boolean;
    allOptionPrefix?: React.ReactElement;
    checklistContainerId?: string;
    noResultDescription?: string;
    hasMultilineOptions?: boolean;
    t: (key: string) => string;
}
declare function ChecklistContainer(props: ChecklistContainerProps): JSX.Element;
export { ChecklistContainer };

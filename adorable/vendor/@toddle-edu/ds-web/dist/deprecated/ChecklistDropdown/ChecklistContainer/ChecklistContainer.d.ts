import React from "react";
import { ChecklistOverlayProps } from "../ChecklistOverlay/ChecklistOverlay";
export interface ChecklistOptionInterface {
    value: string;
    label?: string;
    isDivider?: boolean;
    prefixElement?: React.ReactElement;
    disabled?: boolean;
    disabledTooltip?: string;
    options?: Array<ChecklistOptionInterface>;
    isArchived?: boolean;
    subText?: string;
}
export interface ChecklistContainerProps extends Omit<ChecklistOverlayProps, "isSearchEnabled" | "primaryButtonLabel" | "secondaryButtonLabel" | "checklistLabel" | "isConfirmation" | "onSearchTextChange"> {
    searchText?: string;
    isMatchingTextEnabled?: boolean;
    allOptionPrefix?: React.ReactElement;
    checklistContainerId?: string;
    t: (key: string) => string;
}
declare function ChecklistContainer(props: ChecklistContainerProps): JSX.Element;
export { ChecklistContainer };

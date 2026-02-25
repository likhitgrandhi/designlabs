import React from "react";
import { ChecklistOptionInterface } from "../ChecklistContainer/ChecklistContainer";
export interface ChecklistOverlayProps {
    isSearchEnabled?: boolean;
    primaryButtonLabel?: string;
    secondaryButtonLabel?: string;
    isConfirmation?: boolean;
    onSearchTextChange?: (value: string) => void;
    checklistLabel?: string;
    options: Array<ChecklistOptionInterface>;
    value: Array<string>;
    allOptionLabel?: string;
    showAllOption?: boolean;
    loader?: React.ReactElement | null;
    onChange?: (newValue: Array<string>) => void;
    noResultLabel?: string;
    hasAvatar?: boolean;
    checklistContainerClassName?: string;
    isMatchingTextEnabled?: boolean;
    allOptionPrefix?: React.ReactElement;
    showSelectedOptionsOnTop?: boolean;
    testId?: string;
    onScrollEnd?: () => void;
    sortSelectedOptions?: boolean;
    lang?: string;
    onVisibleChange?: (visible: boolean) => void;
    placeholder?: string;
}
export declare const ChecklistOverlay: React.ForwardRefExoticComponent<ChecklistOverlayProps & React.RefAttributes<HTMLDivElement>>;

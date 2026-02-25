import React from "react";
import type { Key } from "react-stately";
import type { FilterMenuOptionProps } from "../types";
import type { SelectedKeysType } from "../../Menu/commonHelpers/commonTypes";
interface SelectAllConfiguration {
    isSelectAllEnabled?: boolean;
    allOptionsLabel?: string;
    allOptionsPrefix?: React.ReactElement;
    showSelectAllDivider?: boolean;
    parentKey?: Key;
}
/**
 * Main hook that processes filter menu options with comprehensive search, sorting, and selection management.
 *
 * Executes a complete processing pipeline: validates inputs, applies search filtering with support for
 * both hierarchical and flattened modes, conditionally applies sorting (skipped during active search),
 * and intelligently adds "Select All" options when appropriate based on selection type and context.
 *
 * Supports both flat (Key[]) and hierarchical (SelectedKeysType) selection modes.
 */
declare const useFilteredItems: (menuOptions: FilterMenuOptionProps[], userSearchInput: string, shouldShowSelectedOptionsFirst?: boolean, shouldSortSelectedOptionsAlphabetically?: boolean, selectedItemKeysByParent?: SelectedKeysType | Key[] | undefined, currentParentKey?: Key | undefined, selectAllConfig?: SelectAllConfiguration | undefined, isMatchingTextEnabled?: boolean, isFilterSearch?: boolean) => FilterMenuOptionProps[];
export default useFilteredItems;

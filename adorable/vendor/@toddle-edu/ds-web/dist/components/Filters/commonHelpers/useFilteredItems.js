import React, { useMemo } from "react";
import { ChevronRightOutlined } from "@toddle-edu/ds-icons";
import { getSelectAllOption, getSelectAllPrefix, hasRadioSelectionType, SELECT_ALL_DIVIDER_KEY, } from "../../Menu/commonHelpers/utils";
import { getTextWithMatchingText } from "../../SideNavigation/commonHelpers";
const DEFAULT_SELECT_ALL_LABEL = "Select all";
/**
 * Validates if input strings are valid for processing.
 * Returns true only for non-empty strings after trimming whitespace.
 */
const isValidString = (str) => {
    return typeof str === "string" && str.trim().length > 0;
};
/**
 * Validates if options array is valid for processing.
 * Returns true only for arrays that exist and contain at least one item.
 */
const isValidOptionsArray = (options) => {
    return Array.isArray(options) && options.length > 0;
};
/**
 * Performs case-insensitive substring matching between text and search query.
 */
const isTextMatched = (text, query) => {
    if (!isValidString(text) || !isValidString(query)) {
        return false;
    }
    return text.toLowerCase().includes(query.toLowerCase());
};
/**
 * Checks if an option or any of its nested children match the search query.
 */
const doesOptionMatchQuery = (option, query) => {
    var _a;
    if (!isValidString(query)) {
        return true;
    }
    const labelMatches = isTextMatched(option.label || "", query);
    const hasMatchingChildren = (_a = option.options) === null || _a === void 0 ? void 0 : _a.some((child) => doesOptionMatchQuery(child, query));
    return labelMatches || Boolean(hasMatchingChildren);
};
/**
 * Flattens nested options for dropdown search mode into a single-level list.
 * Creates parent → child breadcrumb format with chevron separator for visual hierarchy.
 * Processes both parent and child matches recursively to build comprehensive search results.
 */
const flattenMatchingChildren = (options, query, parentLabel = "", parentSelectionType, isMatchingTextEnabled = false) => {
    if (!isValidString(query)) {
        return options;
    }
    const processOption = (option) => {
        var _a;
        const currentLabel = option.label || "";
        const renderedText = getTextWithMatchingText(isMatchingTextEnabled, currentLabel, query);
        const fullLabel = parentLabel ? (React.createElement("div", { className: "flex items-center truncate" },
            React.createElement("span", { className: "text-secondary truncate max-w-[50%]" }, parentLabel),
            React.createElement(ChevronRightOutlined, { className: "flex-shrink-0 mx-1 icon-secondary", size: "xxx-small" }),
            React.createElement("span", { className: "text-primary truncate flex-1" }, renderedText))) : ({ renderedText });
        const parentLabelMatches = isTextMatched(currentLabel, query);
        const hasMatchingChildren = (_a = option.options) === null || _a === void 0 ? void 0 : _a.some((child) => doesOptionMatchQuery(child, query));
        const shouldIncludeParent = parentLabelMatches || hasMatchingChildren;
        const parentOption = shouldIncludeParent
            ? Object.assign(Object.assign(Object.assign({}, option), { subText: "", prefix: option.prefix, label: parentLabel ? fullLabel : renderedText, isSearchedItem: true }), (parentSelectionType && { selectionType: parentSelectionType })) : null;
        const flattenedChildren = isValidOptionsArray(option.options)
            ? flattenMatchingChildren(option.options, query, parentLabel || currentLabel, option.selectionType, isMatchingTextEnabled)
            : [];
        return {
            parentOption,
            flattenedChildren,
        };
    };
    const processedOptions = options.map(processOption);
    const parentOptions = processedOptions
        .map(({ parentOption }) => parentOption)
        .filter((option) => option !== null);
    const childOptions = processedOptions.flatMap(({ flattenedChildren }) => flattenedChildren);
    return [...parentOptions, ...childOptions];
};
/**
 * Main filtering function that applies search query to options array.
 * Returns original options unchanged if no search query is provided.
 */
const filterOptionsByQuery = (options, query, isMatchingTextEnabled = false, isFilterSearch = false) => {
    if (!isValidString(query)) {
        return options;
    }
    // Use flattened search for dropdown mode
    if (isFilterSearch) {
        return flattenMatchingChildren(options, query, "", undefined, isMatchingTextEnabled);
    }
    return options
        .filter((option) => doesOptionMatchQuery(option, query))
        .map((option) => filterNestedOptions(option, query));
};
/**
 * Recursively filters nested options while preserving parent-child hierarchy.
 * If parent matches, includes all children; otherwise filters children individually.
 */
const filterNestedOptions = (option, query) => {
    if (!isValidOptionsArray(option.options)) {
        return option;
    }
    const parentLabelMatches = isTextMatched(option.label || "", query);
    // If parent label matches, include all children
    if (parentLabelMatches) {
        return Object.assign(Object.assign({}, option), { options: option.options });
    }
    // Otherwise, filter children recursively
    const filteredChildren = filterOptionsByQuery(option.options, query);
    return Object.assign(Object.assign({}, option), { options: filteredChildren.length > 0 ? filteredChildren : [] });
};
/**
 * Sorts options alphabetically by their label using locale-aware comparison.
 */
const sortOptionsAlphabetically = (options) => {
    return [...options].sort((optionA, optionB) => (optionA.label || "").localeCompare(optionB.label || ""));
};
/**
 * Separates options into two groups: selected and unselected.
 * Returns an object with both arrays for easy destructuring and further processing.
 */
const partitionOptionsBySelection = (options, selectedKeys) => {
    const selectedOptions = [];
    const unselectedOptions = [];
    options.forEach((option) => {
        if (selectedKeys.has(option.key)) {
            selectedOptions.push(option);
        }
        else {
            unselectedOptions.push(option);
        }
    });
    return { selectedOptions, unselectedOptions };
};
/**
 * Moves selected options to the beginning of the array while preserving order within groups.
 * Returns original array unchanged if no items are selected for efficiency.
 */
const moveSelectedOptionsFirst = (options, selectedKeys) => {
    if (selectedKeys.length === 0) {
        return options;
    }
    const selectedKeySet = new Set(selectedKeys);
    const { selectedOptions, unselectedOptions } = partitionOptionsBySelection(options, selectedKeySet);
    return [...selectedOptions, ...unselectedOptions];
};
/**
 * Sorts children within a group based on selection status and alphabetical preferences.
 * Selected items are placed first, then optionally sorted alphabetically if configured.
 */
const sortChildrenInGroup = (children, sortingContext) => {
    const { selectedKeys, shouldSortAlphabetically } = sortingContext;
    const { selectedOptions, unselectedOptions } = partitionOptionsBySelection(children, selectedKeys);
    const sortedSelectedOptions = shouldSortAlphabetically
        ? sortOptionsAlphabetically(selectedOptions)
        : selectedOptions;
    return [...sortedSelectedOptions, ...unselectedOptions];
};
/**
 * Recursively applies sorting to nested option groups throughout the entire hierarchy.
 * Processes each level independently while maintaining the nested structure.
 */
const sortOptionsWithinGroups = (options, sortingContext) => {
    return options.map((option) => {
        if (!isValidOptionsArray(option.options)) {
            return option;
        }
        const sortedChildren = sortChildrenInGroup(option.options, sortingContext);
        return Object.assign(Object.assign({}, option), { options: sortOptionsWithinGroups(sortedChildren, sortingContext) });
    });
};
/**
 * Applies complete sorting configuration to the entire options array.
 * Orchestrates both group-level and top-level sorting based on configuration settings.
 */
const applySortingConfiguration = (options, config) => {
    const { shouldShowSelectedOptionsFirst, shouldSortSelectedOptionsAlphabetically, selectedItemKeys, } = config;
    if (!shouldShowSelectedOptionsFirst) {
        return options;
    }
    const selectedKeySet = new Set(selectedItemKeys);
    const sortingContext = {
        selectedKeys: selectedKeySet,
        shouldSortAlphabetically: shouldSortSelectedOptionsAlphabetically,
    };
    // Sort within groups first
    const optionsWithSortedGroups = sortOptionsWithinGroups(options, sortingContext);
    // Move selected top-level options to the beginning
    const reorderedOptions = moveSelectedOptionsFirst(optionsWithSortedGroups, selectedItemKeys);
    // Sort selected top-level options alphabetically if needed
    if (shouldSortSelectedOptionsAlphabetically) {
        const { selectedOptions, unselectedOptions } = partitionOptionsBySelection(reorderedOptions, selectedKeySet);
        return [
            ...sortOptionsAlphabetically(selectedOptions),
            ...unselectedOptions,
        ];
    }
    return reorderedOptions;
};
// ============================================================================
// SELECT ALL FUNCTIONALITY
// ============================================================================
/**
 * Creates a divider option for visually separating "Select All" from other options.
 * Uses a special key to identify and handle divider elements in the menu rendering.
 */
const createSelectAllDivider = (parentKey) => ({
    key: SELECT_ALL_DIVIDER_KEY,
    isDivider: true,
    parent: parentKey,
});
/**
 * Creates the complete "Select All" items array including optional divider.
 * Builds the select all option with proper prefix and conditionally adds a divider below it.
 */
const createSelectAllItems = (parentKey = "", allOptionsLabel, allOptionsPrefix, showSelectAllDivider, menuOptions) => {
    const selectAllPrefix = getSelectAllPrefix(menuOptions, allOptionsPrefix);
    const selectAllOption = getSelectAllOption(parentKey, allOptionsLabel, selectAllPrefix, menuOptions);
    const selectAllItems = [selectAllOption];
    if (showSelectAllDivider) {
        selectAllItems.push(createSelectAllDivider(parentKey));
    }
    return selectAllItems;
};
/**
 * Adds "Select All" options to the beginning of the options array when appropriate.
 * Only adds if conditions are met: checkbox mode, has parent key, and select all is enabled.
 */
const addSelectAllOptions = (options, selectAllConfig, menuOptions) => {
    const { isSelectAllEnabled = true, allOptionsLabel = DEFAULT_SELECT_ALL_LABEL, allOptionsPrefix, showSelectAllDivider = false, parentKey, } = selectAllConfig;
    const shouldAddSelectAllOption = isSelectAllEnabled && !hasRadioSelectionType(options) && parentKey;
    if (!shouldAddSelectAllOption) {
        return options;
    }
    const selectAllItems = createSelectAllItems(parentKey, allOptionsLabel, allOptionsPrefix, showSelectAllDivider, menuOptions);
    return [...selectAllItems, ...options];
};
/**
 * Determines if sorting should be skipped to preserve search result relevance.
 * Returns true when user is actively searching and sorting is enabled, maintaining search order priority.
 */
const shouldSkipSorting = (hasSearchQuery, hasSortingEnabled) => {
    return hasSearchQuery && hasSortingEnabled;
};
/**
 * Main processing pipeline that orchestrates the complete filtering and sorting workflow.
 * Applies search filtering first, then conditionally applies sorting based on search state and mode.
 */
const processOptions = (menuOptions, userSearchInput, shouldShowSelectedOptionsFirst, shouldSortSelectedOptionsAlphabetically, selectedItemKeys, isMatchingTextEnabled = false, isFilterSearch = false) => {
    const searchedOptions = filterOptionsByQuery(menuOptions, userSearchInput, isMatchingTextEnabled, isFilterSearch);
    const hasSearchQuery = isValidString(userSearchInput);
    const hasSortingEnabled = shouldShowSelectedOptionsFirst || shouldSortSelectedOptionsAlphabetically;
    // Skip sorting for dropdown search mode or when search query is active
    if (isFilterSearch || shouldSkipSorting(hasSearchQuery, hasSortingEnabled)) {
        return searchedOptions;
    }
    const sortingConfig = {
        shouldShowSelectedOptionsFirst,
        shouldSortSelectedOptionsAlphabetically,
        selectedItemKeys,
    };
    return applySortingConfiguration(searchedOptions, sortingConfig);
};
// ============================================================================
// MAIN HOOK
// ============================================================================
/**
 * Main hook that processes filter menu options with comprehensive search, sorting, and selection management.
 *
 * Executes a complete processing pipeline: validates inputs, applies search filtering with support for
 * both hierarchical and flattened modes, conditionally applies sorting (skipped during active search),
 * and intelligently adds "Select All" options when appropriate based on selection type and context.
 *
 * Supports both flat (Key[]) and hierarchical (SelectedKeysType) selection modes.
 */
const useFilteredItems = (menuOptions, userSearchInput, shouldShowSelectedOptionsFirst = true, shouldSortSelectedOptionsAlphabetically = false, selectedItemKeysByParent, currentParentKey, selectAllConfig, isMatchingTextEnabled = false, isFilterSearch = false) => {
    const filteredOptions = useMemo(() => {
        if (!isValidOptionsArray(menuOptions)) {
            return [];
        }
        // Handle both flat and hierarchical selection modes
        let selectedItemKeys = [];
        if (Array.isArray(selectedItemKeysByParent)) {
            // Flat mode: selectedItemKeysByParent is Key[]
            selectedItemKeys = selectedItemKeysByParent;
        }
        else if (currentParentKey && selectedItemKeysByParent) {
            // Hierarchical mode: selectedItemKeysByParent is SelectedKeysType
            selectedItemKeys = selectedItemKeysByParent[currentParentKey] || [];
        }
        let processedOptions = processOptions(menuOptions, userSearchInput, shouldShowSelectedOptionsFirst, shouldSortSelectedOptionsAlphabetically, selectedItemKeys, isMatchingTextEnabled, isFilterSearch);
        const hasSearchQuery = isValidString(userSearchInput);
        // Add select all options only if there's no search query and not in dropdown search mode
        if (selectAllConfig &&
            processedOptions.length > 0 &&
            !hasSearchQuery &&
            !isFilterSearch) {
            processedOptions = addSelectAllOptions(processedOptions, selectAllConfig, menuOptions);
        }
        return processedOptions;
    }, [
        menuOptions,
        userSearchInput,
        shouldShowSelectedOptionsFirst,
        shouldSortSelectedOptionsAlphabetically,
        selectedItemKeysByParent,
        currentParentKey,
        selectAllConfig,
        isMatchingTextEnabled,
        isFilterSearch,
    ]);
    return filteredOptions;
};
export default useFilteredItems;
//# sourceMappingURL=useFilteredItems.js.map
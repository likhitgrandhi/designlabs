/**
 * VirtualizedChecklistContainer
 *
 * Implements virtualization to efficiently render large checklist options by only
 * rendering visible items in the viewport. This prevents performance degradation and memory issues
 * when handling large datasets with nested groups, dividers, and custom prefix elements.
 */
import React, { isValidElement, useMemo, useRef, useCallback, } from "react";
// Third-party libraries
import { useVirtualizer } from "@tanstack/react-virtual";
import cx from "classnames";
// Icons
import { SearchOutlined } from "@toddle-edu/ds-icons";
// Utilities
import { noop } from "../../../Utils/commonHelpers";
import { NoResultDescriptionSizeMap, NoResultTextSizeMap, } from "../../../components/Dropdown/commonStyles";
import { Divider } from "../../../components/Divider";
import { useChecklistContext } from "../Context/ChecklistContext";
import { VirtualizedItem } from "./VirtualizedItem";
const MAX_HEIGHT = 288;
const OVERSCAN_COUNT = 20;
const ESTIMATE_ITEM_SIZE = 36;
const NO_RESULT_HEIGHT = 160; // Height for no results message (h-40 = 160px)
const getChecklistContainerStyle = (actualHeight, width, hasNoResults) => ({
    height: hasNoResults ? NO_RESULT_HEIGHT : Math.min(actualHeight, MAX_HEIGHT),
    width,
    overflowY: "auto",
    contain: "strict",
});
function VirtualizedChecklistContainer(props) {
    var _a, _b;
    //we have to extract t function from props to add localization to default props
    const t = props.t;
    const { options = [], value, allOptionLabel = t("all"), showAllOption = false, onChange = noop, noResultLabel = t("no_result"), checklistContainerClassName, searchText, allOptionPrefix, checklistContainerId, noResultDescription, width = 320, } = props;
    const checklistContextConsumer = useChecklistContext();
    const parentRef = useRef(null);
    const { menuSize } = checklistContextConsumer;
    const getEnabledOptions = () => {
        if (!options.length)
            return [];
        // Use flatMap for efficient flattening and filtering
        return options.flatMap((option) => {
            if (option.disabled || option.isDivider)
                return [];
            if (Array.isArray(option.options) && option.options.length > 0) {
                return option.options
                    .filter((child) => !child.disabled && !child.isDivider)
                    .map((child) => child.value);
            }
            return [option.value];
        });
    };
    const enabledOptions = useMemo(() => getEnabledOptions(), 
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [options]);
    const selectedEnabledOptions = useMemo(() => value.filter((val) => enabledOptions.includes(val)), [value, enabledOptions]);
    const disabledSelectedOptions = useMemo(() => value.filter((val) => !enabledOptions.includes(val)), [value, enabledOptions]);
    const onCheckboxClick = useCallback((value, e) => {
        let updatedValue = [...props.value];
        if (e.target.checked) {
            // add the currentCheckbox in the updatedValue array
            updatedValue.push(value);
        }
        else {
            // remove from the updatedValue array
            updatedValue = updatedValue.filter((val) => val !== value);
        }
        onChange(updatedValue);
    }, [props.value, onChange]);
    const onAllCheckboxClick = useCallback(() => {
        const allEnabledOptionsSelected = selectedEnabledOptions.length === enabledOptions.length;
        // If all enabled options are selected, deselect them; otherwise select all
        const newValue = allEnabledOptionsSelected
            ? disabledSelectedOptions
            : [...disabledSelectedOptions, ...enabledOptions];
        onChange(newValue);
    }, [
        enabledOptions,
        onChange,
        disabledSelectedOptions,
        selectedEnabledOptions,
    ]);
    // Calculate if any prefix element exists in the options tree (moved outside to avoid hook in regular function)
    const isPrefixElementPresent = useMemo(() => {
        return options.some((opt) => {
            var _a;
            if (opt.prefixElement)
                return true;
            if ((_a = opt.options) === null || _a === void 0 ? void 0 : _a.some((child) => child.prefixElement))
                return true;
            return false;
        });
    }, [options]);
    /**
     * Prepares prefix element configuration for rendering
     */
    const preparePrefixElementConfig = useCallback((prefixElement, iconSize) => {
        const validElement = isValidElement(prefixElement)
            ? prefixElement
            : undefined;
        const isAvatar = (validElement === null || validElement === void 0 ? void 0 : validElement.type.displayName) === "Avatar";
        const shouldApplyBackground = iconSize === "large";
        return {
            element: validElement,
            iconSize,
            isAvatar,
            shouldApplyBackground,
        };
    }, []);
    /**
     * Renders a prefix element with proper sizing and styling
     */
    const renderPrefixElement = useCallback((config) => {
        if (!config.element)
            return null;
        const getPrefixSize = () => {
            if (menuSize === "medium" && config.isAvatar) {
                return config.iconSize === "large" ? "medium" : "xx-small";
            }
            return "xx-small";
        };
        const prefixClasses = cx("inline-flex", {
            "p-2 rounded-2 bg-surface-secondary-enabled": !config.isAvatar &&
                menuSize === "medium" &&
                config.shouldApplyBackground,
        });
        const clonedElement = React.cloneElement(config.element, {
            size: getPrefixSize(),
        });
        return React.createElement("div", { className: prefixClasses }, clonedElement);
    }, [menuSize]);
    /**
     * Common wrapper for checklist items
     */
    const ChecklistItemWrapper = useCallback(({ itemKey, isDisabled = false, isInteractive = true, onClick, children, }) => {
        const wrapperClasses = cx("cursor-pointer", {
            "hover:bg-surface-primary-hover": isInteractive && !isDisabled,
            "opacity-40 cursor-not-allowed": isDisabled,
        });
        return (React.createElement("div", { role: "none", key: itemKey, className: wrapperClasses, onClick: onClick }, children));
    }, []);
    /**
     * Processes a single option and adds it to the flattened list
     */
    const processOption = useCallback((option, index, isLastOption) => {
        const items = [];
        if (option.isDivider) {
            items.push(React.createElement(Divider, { key: `divider-${option.value}-${index}`, dsVersion: "2.0" }));
            return items;
        }
        if (option.options && option.options.length > 0) {
            // Add group label
            items.push(React.createElement(VirtualizedItem, { key: `group-${option.value}`, itemType: "group", option: option, selectedValues: value, isPrefixElementPresent: isPrefixElementPresent, onGroupClick: onChange, preparePrefixElementConfig: preparePrefixElementConfig, renderPrefixElement: renderPrefixElement, ChecklistItemWrapper: ChecklistItemWrapper }));
            // Add all children
            for (const childOption of option.options) {
                if (childOption.isDivider) {
                    items.push(React.createElement(Divider, { key: `divider-child-${childOption.value}`, dsVersion: "2.0" }));
                }
                else {
                    items.push(React.createElement(VirtualizedItem, { key: childOption.value, itemType: "regular", option: childOption, selectedValues: value, isPrefixElementPresent: isPrefixElementPresent, onItemClick: onCheckboxClick, preparePrefixElementConfig: preparePrefixElementConfig, renderPrefixElement: renderPrefixElement, ChecklistItemWrapper: ChecklistItemWrapper }));
                }
            }
            // Add divider after group (if not last)
            if (!isLastOption) {
                items.push(React.createElement(Divider, { key: `divider-after-group-${option.value}-${index}`, dsVersion: "2.0" }));
            }
        }
        else {
            // Regular item
            items.push(React.createElement(VirtualizedItem, { key: option.value, itemType: "regular", option: option, selectedValues: value, isPrefixElementPresent: isPrefixElementPresent, onItemClick: onCheckboxClick, preparePrefixElementConfig: preparePrefixElementConfig, renderPrefixElement: renderPrefixElement, ChecklistItemWrapper: ChecklistItemWrapper }));
        }
        return items;
    }, [
        value,
        isPrefixElementPresent,
        onChange,
        preparePrefixElementConfig,
        renderPrefixElement,
        ChecklistItemWrapper,
        onCheckboxClick,
    ]);
    /**
     * Flattens options tree into a flat list of renderable items
     */
    const getChecklistItemList = useCallback(() => {
        const flattenedItems = [];
        // Add "All" option if enabled and no search
        if (showAllOption && searchText === "") {
            flattenedItems.push(React.createElement(VirtualizedItem, { key: "all-option", itemType: "all", allOptionLabel: allOptionLabel, enabledOptions: enabledOptions, selectedValues: value, allOptionPrefix: allOptionPrefix, isPrefixElementPresent: isPrefixElementPresent, options: options, onSelectAllClick: onAllCheckboxClick, preparePrefixElementConfig: preparePrefixElementConfig, renderPrefixElement: renderPrefixElement, ChecklistItemWrapper: ChecklistItemWrapper }));
        }
        // Flatten options tree
        for (const [index, option] of options.entries()) {
            const isLastOption = index === options.length - 1;
            const processedItems = processOption(option, index, isLastOption);
            flattenedItems.push(...processedItems);
        }
        return flattenedItems;
    }, [
        showAllOption,
        searchText,
        allOptionLabel,
        enabledOptions,
        value,
        allOptionPrefix,
        isPrefixElementPresent,
        options,
        onAllCheckboxClick,
        preparePrefixElementConfig,
        renderPrefixElement,
        ChecklistItemWrapper,
        processOption,
    ]);
    const checklistContainerClasses = cx("overflow-y-auto max-h-72 text-left", checklistContainerClassName);
    const noResultWrapperClasses = "flex flex-col justify-center items-center w-full h-full text-center px-4 gap-2 text-secondary";
    const checklistItems = useMemo(() => getChecklistItemList(), [getChecklistItemList]);
    const virtualizer = useVirtualizer({
        count: checklistItems.length,
        getScrollElement: () => parentRef.current,
        estimateSize: () => ESTIMATE_ITEM_SIZE,
        overscan: OVERSCAN_COUNT,
    });
    const items = virtualizer.getVirtualItems();
    // Calculate dynamic height based on actual content
    const totalContentHeight = virtualizer.getTotalSize();
    const hasNoResults = options.length === 0;
    const containerStyle = getChecklistContainerStyle(totalContentHeight, width, hasNoResults);
    const renderNoResultLabel = () => {
        if (options.length > 0)
            return null;
        return (React.createElement("div", { className: noResultWrapperClasses },
            React.createElement(SearchOutlined, { variant: "subtle" }),
            React.createElement("div", { className: cx("flex flex-col max-w-[320px]") },
                React.createElement("div", { className: NoResultTextSizeMap[menuSize] }, noResultLabel),
                React.createElement("div", { className: NoResultDescriptionSizeMap[menuSize] }, noResultDescription))));
    };
    return (React.createElement("div", { style: containerStyle, className: checklistContainerClasses, id: checklistContainerId, ref: parentRef }, options.length > 0 ? (React.createElement("div", { style: {
            height: virtualizer.getTotalSize(),
            width: "100%",
            position: "relative",
        } },
        React.createElement("div", { style: {
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                transform: `translateY(${(_b = (_a = items[0]) === null || _a === void 0 ? void 0 : _a.start) !== null && _b !== void 0 ? _b : 0}px)`,
            } }, items.map((virtualRow) => (React.createElement("div", { key: String(virtualRow.key), "data-index": virtualRow.index, ref: virtualizer.measureElement }, checklistItems[virtualRow.index])))))) : (renderNoResultLabel())));
}
export { VirtualizedChecklistContainer };
//# sourceMappingURL=VirtualisedChecklistContainer.js.map
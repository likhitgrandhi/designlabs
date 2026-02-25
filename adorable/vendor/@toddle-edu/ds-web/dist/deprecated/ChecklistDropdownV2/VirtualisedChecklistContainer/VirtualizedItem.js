import React, { isValidElement, useRef } from "react";
import cx from "classnames";
import { Tooltip } from "../../Tooltip";
import { MenuCheckbox } from "../../../components/Menu/MenuCheckbox";
import { Avatar } from "../../Avatar";
import useTooltipVisibilityObserver from "../../../hooks/useTooltipVisibilityObserver";
/**
 * Calculates the icon size based on option properties
 */
const computeIconSize = (iconSize, subText) => {
    if (iconSize)
        return iconSize;
    return subText && subText.length > 0 ? "large" : "small";
};
/**
 * Finds the first non-divider item's icon size in options tree
 */
const findNextItemPrefixSize = (options) => {
    for (const option of options) {
        if (option.isDivider)
            continue;
        // If option has no children, return its icon size
        if (!option.options || option.options.length === 0) {
            return computeIconSize(option.iconSize, option.subText);
        }
        // Find first non-divider child
        const firstChild = option.options.find((child) => !child.isDivider);
        if (!firstChild)
            continue;
        return computeIconSize(firstChild.iconSize, firstChild.subText);
    }
    return "small";
};
/**
 * Computes group label state (checked, indeterminate, children values)
 * Only considers enabled options for checked/indeterminate state
 */
const computeGroupLabelState = (parent, selectedValues) => {
    var _a;
    const children = (_a = parent.options) !== null && _a !== void 0 ? _a : [];
    let checkedCount = 0;
    let enabledCount = 0;
    const childrenValues = [];
    for (const child of children) {
        if (child.disabled || child.isDivider)
            continue;
        enabledCount++;
        childrenValues.push(child.value);
        if (selectedValues.includes(child.value))
            checkedCount++;
    }
    // Only consider enabled options for checked/indeterminate state
    const isChecked = enabledCount > 0 && checkedCount === enabledCount;
    const isIndeterminate = checkedCount > 0 && checkedCount < enabledCount;
    return {
        isChecked,
        isIndeterminate,
        childrenValues,
    };
};
const LabelContent = ({ label, subText, labelClassName, subTextClassName, disabled, labelSuffix, }) => {
    const labelRef = useRef(null);
    const subTextRef = useRef(null);
    const showTooltipOnTitle = useTooltipVisibilityObserver({
        elementRef: labelRef,
        dependencies: [label, subText],
    });
    const showTooltipOnSubText = useTooltipVisibilityObserver({
        elementRef: subTextRef,
        dependencies: [label, subText],
    });
    const isValidLabelSuffix = isValidElement(labelSuffix);
    const labelWrapperClasses = cx("flex gap-1 items-center");
    return (React.createElement("div", { className: "flex flex-col truncate w-full" },
        isValidLabelSuffix ? (React.createElement("span", { className: labelWrapperClasses },
            React.createElement(Tooltip, { visible: !disabled && showTooltipOnTitle, tooltip: label, placement: "bottomLeft", overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0" },
                React.createElement("div", { dir: "auto", ref: labelRef, className: cx(labelClassName, "truncate") }, label)),
            labelSuffix)) : (React.createElement(Tooltip, { visible: !disabled && showTooltipOnTitle, tooltip: label, placement: "bottomLeft", overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0" },
            React.createElement("div", { dir: "auto", ref: labelRef, className: cx(labelClassName, "truncate") }, label))),
        subText && (React.createElement(Tooltip, { visible: !disabled && showTooltipOnSubText, tooltip: subText, placement: "bottomLeft", overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0" },
            React.createElement("div", { dir: "auto", ref: subTextRef, className: cx(subTextClassName, "truncate") }, subText)))));
};
/**
 * AllOptionContent - Internal component for rendering "All" option
 */
const AllOptionContent = ({ allOptionLabel, enabledOptions, selectedValues, allOptionPrefix, isPrefixElementPresent, options, onSelectAllClick, preparePrefixElementConfig, renderPrefixElement, ChecklistItemWrapper, }) => {
    const labelRef = useRef(null);
    const showTooltip = useTooltipVisibilityObserver({
        elementRef: labelRef,
        dependencies: [allOptionLabel],
    });
    const selectedEnabledCount = selectedValues.filter((val) => enabledOptions.includes(val)).length;
    const isAllChecked = enabledOptions.length > 0 && enabledOptions.length === selectedEnabledCount;
    const isIndeterminate = selectedEnabledCount > 0 && !isAllChecked;
    const isDisabled = enabledOptions.length === 0;
    const defaultAllOptionPrefix = (() => {
        if (!isPrefixElementPresent)
            return undefined;
        return (React.createElement(Avatar, { size: "xx-small", iconType: "group", color: "violet", dsVersion: "2.0" }));
    })();
    const _allOptionPrefixElement = isPrefixElementPresent
        ? allOptionPrefix !== null && allOptionPrefix !== void 0 ? allOptionPrefix : defaultAllOptionPrefix
        : undefined;
    const allOptionIconSize = findNextItemPrefixSize(options);
    const prefixConfig = preparePrefixElementConfig(_allOptionPrefixElement, allOptionIconSize);
    const handleAllOptionClick = () => {
        if (isDisabled)
            return;
        onSelectAllClick();
    };
    const wrapperClasses = cx("flex gap-2 py-2 px-4 truncate items-center", {
        "justify-between flex-row-reverse": isPrefixElementPresent,
    });
    return (React.createElement(ChecklistItemWrapper, { itemKey: "all", isDisabled: isDisabled, onClick: handleAllOptionClick },
        React.createElement("div", { className: wrapperClasses },
            React.createElement(MenuCheckbox, { isChecked: isAllChecked, isIndeterminate: isIndeterminate, disabled: isDisabled }),
            React.createElement("div", { className: "flex gap-2 truncate items-center" },
                renderPrefixElement(prefixConfig),
                React.createElement(Tooltip, { visible: !isDisabled && showTooltip, tooltip: allOptionLabel, placement: "bottomLeft", overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0" },
                    React.createElement("span", { ref: labelRef, className: "text-body text-primary truncate", dir: "auto" }, allOptionLabel))))));
};
const VirtualizedItem = React.memo(({ itemType, selectedValues, isPrefixElementPresent, preparePrefixElementConfig, renderPrefixElement, ChecklistItemWrapper, 
// All option props
allOptionLabel, enabledOptions, allOptionPrefix, options, onSelectAllClick, 
// Regular & Group option props
option, 
// Regular option props
onItemClick, 
// Group option props
onGroupClick, }) => {
    // All Option rendering
    if (itemType === "all") {
        if (!allOptionLabel || !enabledOptions || !options || !onSelectAllClick) {
            return null;
        }
        return (React.createElement(AllOptionContent, { allOptionLabel: allOptionLabel, enabledOptions: enabledOptions, selectedValues: selectedValues, allOptionPrefix: allOptionPrefix, isPrefixElementPresent: isPrefixElementPresent, options: options, onSelectAllClick: onSelectAllClick, preparePrefixElementConfig: preparePrefixElementConfig, renderPrefixElement: renderPrefixElement, ChecklistItemWrapper: ChecklistItemWrapper }));
    }
    // Validate option prop for group and regular items
    if (!option)
        return null;
    // Group Label rendering
    if (itemType === "group") {
        if (!onGroupClick)
            return null;
        const { isChecked, isIndeterminate, childrenValues } = computeGroupLabelState(option, selectedValues);
        const iconSize = computeIconSize(option.iconSize, option.subText);
        const prefixConfig = preparePrefixElementConfig(option.prefixElement, iconSize);
        const handleGroupLabelClick = () => {
            const uncheckedValues = selectedValues.filter((val) => !childrenValues.includes(val));
            if (isChecked) {
                onGroupClick(uncheckedValues);
            }
            else {
                onGroupClick([...uncheckedValues, ...childrenValues]);
            }
        };
        const wrapperClasses = cx("flex gap-2 py-2 px-4 truncate", {
            "items-start": option.subText,
            "items-center": !option.subText,
            "justify-between flex-row-reverse": isPrefixElementPresent || prefixConfig.element,
        });
        return (React.createElement(ChecklistItemWrapper, { itemKey: option.value, onClick: handleGroupLabelClick },
            React.createElement("div", { className: wrapperClasses },
                React.createElement(MenuCheckbox, { isChecked: isChecked, isIndeterminate: isIndeterminate }),
                React.createElement("div", { className: cx("flex gap-2 truncate", {
                        "items-start": option.subText,
                        "items-center": !option.subText,
                    }) },
                    renderPrefixElement(prefixConfig),
                    React.createElement(LabelContent, { label: option.label, subText: option.subText, labelClassName: "text-label text-primary", subTextClassName: "text-label-s text-secondary", labelSuffix: option.labelSuffix })))));
    }
    // Regular Item rendering
    if (!onItemClick)
        return null;
    const isChecked = selectedValues.includes(option.value);
    const iconSize = computeIconSize(option.iconSize, option.subText);
    const prefixConfig = preparePrefixElementConfig(option.prefixElement, iconSize);
    const handleItemClick = () => {
        if (option.disabled)
            return;
        const syntheticEvent = {
            target: { checked: !isChecked },
        };
        onItemClick(option.value, syntheticEvent);
    };
    const wrapperClasses = cx("flex gap-2 py-2 px-4 truncate", option.subText ? "items-start" : "items-center", {
        "justify-between flex-row-reverse": isPrefixElementPresent || prefixConfig.element,
    });
    return (React.createElement(ChecklistItemWrapper, { itemKey: option.value, isDisabled: option.disabled, onClick: handleItemClick },
        React.createElement("div", { className: wrapperClasses },
            React.createElement(MenuCheckbox, { isChecked: isChecked, disabled: option.disabled }),
            React.createElement("div", { className: cx("flex gap-2 truncate", option.subText ? "items-start" : "items-center") },
                renderPrefixElement(prefixConfig),
                React.createElement(LabelContent, { label: option.label, subText: option.subText, labelClassName: "text-body text-primary", subTextClassName: "text-body-s text-secondary", disabled: option.disabled, labelSuffix: option.labelSuffix })))));
});
VirtualizedItem.displayName = "VirtualizedItem";
export { VirtualizedItem };
//# sourceMappingURL=VirtualizedItem.js.map
import React from "react";
import cx from "classnames";
// React Aria and React Stately
import { useMenuSection } from "@react-aria/menu";
import { useSeparator } from "@react-aria/separator";
import { useHover } from "@react-aria/interactions";
import { useFocusManager } from "@react-aria/focus";
// Common Helpers
import { getIsLastSection, getSectionHeaderCheckboxState, getSectionSelectionType, handleSectionHeaderSelection, renderSelectionItem, hasSectionChildrenPrefix, } from "./commonHelpers/utils";
import { MenuItem } from "./MenuItem";
import { useMenuContext, useMenuStateContext } from "./Context/MenuContext";
export function MenuSection({ section, state }) {
    const { groupProps } = useMenuSection({
        heading: section.rendered,
        "aria-label": section["aria-label"],
    });
    const { separatorProps } = useSeparator({
        elementType: "li",
    });
    const { flatSelectionMode = false } = useMenuContext() || {};
    const { showSectionHeaderCheckbox = false, onChange, selectedItemKeys = {}, } = useMenuStateContext() || {};
    const sectionSelectionType = getSectionSelectionType(state.collection, section.key);
    // Only show checkbox if section selection type is not "radio"
    const shouldShowCheckbox = showSectionHeaderCheckbox && sectionSelectionType !== "radio";
    const { hoverProps, isHovered } = useHover({
        isDisabled: !shouldShowCheckbox,
    });
    const headerText = section.rendered;
    const isLastSection = getIsLastSection(state.collection, section.key);
    // Check if any child in this section has a prefix
    const hasChildrenWithPrefix = hasSectionChildrenPrefix(state.collection, section.key);
    const { isSelected, isIndeterminate } = getSectionHeaderCheckboxState(state.collection, section.key, selectedItemKeys, flatSelectionMode);
    const handleHeaderClick = () => {
        if (!onChange || !shouldShowCheckbox)
            return;
        handleSectionHeaderSelection(state.collection, section.key, selectedItemKeys, onChange, flatSelectionMode);
    };
    const sectionHeaderClasses = cx("text-primary text-label flex items-center w-full text-left keyboard-focus-ring", hasChildrenWithPrefix ? "justify-between px-4 py-2" : "gap-2 px-4 py-2", {
        "cursor-pointer hover:bg-surface-primary-hover": shouldShowCheckbox,
        "bg-surface-primary-hover": shouldShowCheckbox && isHovered,
    });
    const focusManager = useFocusManager();
    const handleKeyDown = (event) => {
        const { key } = event;
        switch (key) {
            case "Enter":
            case " ":
                event.preventDefault();
                event.stopPropagation();
                handleHeaderClick();
                break;
            case "ArrowDown":
                event.preventDefault();
                event.stopPropagation();
                if (focusManager) {
                    focusManager.focusNext({ wrap: true, tabbable: true });
                }
                break;
            case "ArrowUp":
                event.preventDefault();
                event.stopPropagation();
                if (focusManager) {
                    focusManager.focusPrevious({ wrap: true, tabbable: true });
                }
                break;
            default:
                break;
        }
    };
    return (React.createElement("section", Object.assign({}, groupProps),
        React.createElement("div", Object.assign({ id: groupProps["aria-labelledby"], tabIndex: shouldShowCheckbox ? 0 : -1, className: sectionHeaderClasses, onClick: handleHeaderClick, onKeyDown: handleKeyDown, "aria-label": headerText }, hoverProps),
            shouldShowCheckbox && !hasChildrenWithPrefix && (React.createElement("span", { className: "flex-shrink-0" }, renderSelectionItem({
                selectionType: "checkbox",
                isDisabled: false,
                isItemSelected: isSelected,
                isIndeterminate,
            }))),
            React.createElement("span", { "aria-hidden": "true" }, headerText),
            shouldShowCheckbox && hasChildrenWithPrefix && (React.createElement("span", { className: "flex-shrink-0" }, renderSelectionItem({
                selectionType: "checkbox",
                isDisabled: false,
                isItemSelected: isSelected,
                isIndeterminate,
            })))),
        [...section.childNodes].map((node) => (React.createElement(MenuItem, { key: node.key, item: node, state: state }))),
        !isLastSection && (React.createElement("li", Object.assign({ "aria-hidden": true }, separatorProps, { className: "border-t-1 border-secondary my-1" })))));
}
//# sourceMappingURL=MenuSection.js.map
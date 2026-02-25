var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import React, { isValidElement, useMemo, useRef } from "react";
import { ChevronRightOutlined, PinFilled, PinOutlined, TickLargeOutlined, } from "@toddle-edu/ds-icons";
import cx from "classnames";
// React Aria
import { useObjectRef, mergeRefs, mergeProps } from "@react-aria/utils";
import { useMenuItem } from "@react-aria/menu";
import { useSeparator } from "@react-aria/separator";
import { useButton } from "@react-aria/button";
import { useHover } from "@react-aria/interactions";
import { useFocusManager } from "@react-aria/focus";
// Common Helpers & Components
import { ConditionalWrapper } from "../../Utils/commonHelpers";
import useTooltipVisibilityObserver from "../../hooks/useTooltipVisibilityObserver";
import { useTextWrappingDetection } from "../../hooks/useTextWrappingDetection";
import { Tooltip } from "../../deprecated/Tooltip";
import { Badge } from "../../deprecated/Badge";
// Local helpers
import { getBadgeCount, handleItemSelection, renderSelectionItem, getCheckboxState, RenderPrefixElement, getTabIndex, buildTestId, getSectionSelectionType, } from "./commonHelpers/utils";
import { useMenuContext, useMenuStateContext, useSubmenuTriggerContext, } from "./Context/MenuContext";
import { getTextWithMatchingText } from "../SideNavigation/commonHelpers";
export function MenuItem({ item, state }) {
    var _a, _b;
    const { isDivider = false, isDisabled = false, prefix, labelSuffix, label = "", subText = "", disabledTooltip = "", hasMultilineOptions = false, parent, onChange, onPinKeysChange, onSubMenuChange, isPinEnabled = false, isArchived = false, isSearchedItem = false, iconSize, testId, selectionType: _selectionType, } = item.props;
    const submenuTriggerContext = useSubmenuTriggerContext();
    const _c = submenuTriggerContext || {}, { triggerRef, isOpen } = _c, submenuTriggerProps = __rest(_c, ["triggerRef", "isOpen"]);
    const isSubmenuTrigger = !!submenuTriggerContext;
    const ref = React.useRef(null);
    const labelRef = useRef(null);
    const subTextRef = useRef(null);
    const pinButtonRef = useRef(null);
    const isSubTextPresent = Boolean(subText && subText.length > 0);
    const mergedTriggerRefAndItemRef = useObjectRef(useMemo(() => mergeRefs(ref, triggerRef), [ref, triggerRef]));
    const sectionSelectionType = useMemo(() => getSectionSelectionType(state.collection, parent), [state.collection, parent]);
    const { selectionType: menuSelectionType, searchText = "", isMatchingTextEnabled = false, isStickySubmenu, submenuLevel = 0, flatSelectionMode = false, } = useMenuContext() || {};
    const selectionType = (_b = (_a = _selectionType !== null && _selectionType !== void 0 ? _selectionType : menuSelectionType) !== null && _a !== void 0 ? _a : sectionSelectionType) !== null && _b !== void 0 ? _b : "checkbox";
    const { selectedItemKeys, pinnedItemKeys, setActiveSubmenuKey, activeSubmenuKey, rootMenuTriggerState, } = useMenuStateContext() || {};
    const focusManager = useFocusManager();
    const { isItemSelected = false, isIndeterminate } = getCheckboxState(state.collection, parent, selectedItemKeys || {}, item.key, flatSelectionMode);
    const badgeCount = getBadgeCount(selectedItemKeys, item.key, submenuLevel);
    const showTooltipOnLabel = useTooltipVisibilityObserver({
        elementRef: labelRef,
        dependencies: [label, hasMultilineOptions],
    });
    const showTooltipOnSubText = useTooltipVisibilityObserver({
        elementRef: subTextRef,
        dependencies: [subText, hasMultilineOptions],
    });
    const { hoverProps, isHovered } = useHover({
        isDisabled: isDisabled,
    });
    const { buttonProps: pinIconProps } = useButton({
        onPress: () => {
            if (pinnedItemKeys === null || pinnedItemKeys === void 0 ? void 0 : pinnedItemKeys.includes(item.key)) {
                const newPinnedKeys = pinnedItemKeys.filter((key) => key !== item.key);
                onPinKeysChange === null || onPinKeysChange === void 0 ? void 0 : onPinKeysChange(newPinnedKeys);
            }
            else {
                const newPinnedKeys = [...(pinnedItemKeys || []), item.key];
                onPinKeysChange === null || onPinKeysChange === void 0 ? void 0 : onPinKeysChange(newPinnedKeys);
            }
        },
    }, pinButtonRef);
    const handleSelectionChange = () => {
        handleItemSelection({
            collection: state.collection,
            itemKey: item.key,
            parent,
            selectionType,
            isItemSelected,
            selectedItemKeys: selectedItemKeys || {},
            onChange,
            flatSelectionMode,
        });
    };
    /**
     * Handles keyboard navigation and selection for menu items.
     * - Enter: Selects the item.
     * - ArrowDown: Moves focus to the next item.
     * - ArrowUp: Moves focus to the previous item.
     */
    const handleKeyDown = (event) => {
        const { key } = event;
        switch (key) {
            case "Enter":
            case " ":
                event.preventDefault();
                event.stopPropagation();
                if (isSubmenuTrigger) {
                    onSubMenuChange === null || onSubMenuChange === void 0 ? void 0 : onSubMenuChange(item.key);
                    setActiveSubmenuKey === null || setActiveSubmenuKey === void 0 ? void 0 : setActiveSubmenuKey(item.key);
                    return;
                }
                handleSelectionChange();
                if (isSearchedItem && rootMenuTriggerState) {
                    rootMenuTriggerState.close();
                }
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
    const onAction = () => {
        if (isSubmenuTrigger) {
            onSubMenuChange === null || onSubMenuChange === void 0 ? void 0 : onSubMenuChange(item.key);
            setActiveSubmenuKey === null || setActiveSubmenuKey === void 0 ? void 0 : setActiveSubmenuKey(item.key);
            return;
        }
        handleSelectionChange();
        if (isSearchedItem && rootMenuTriggerState) {
            rootMenuTriggerState.close();
        }
    };
    const { menuItemProps, labelProps, descriptionProps } = useMenuItem(Object.assign(Object.assign(Object.assign(Object.assign({ key: item.key, isDisabled: isDisabled }, submenuTriggerProps), (isStickySubmenu && { onHoverChange: () => { }, onPress: onAction })), (!isStickySubmenu && {
        onAction: onAction,
        // useMenuItem does not except onHover (instead onHoverStart)
        onHoverStart: () => {
            if (!isSubmenuTrigger)
                return;
            onSubMenuChange === null || onSubMenuChange === void 0 ? void 0 : onSubMenuChange(item.key);
        },
    })), { isSelected: isItemSelected }), state, mergedTriggerRefAndItemRef);
    const { separatorProps } = useSeparator({
        elementType: "li",
    });
    const isInlineSubmenuActive = activeSubmenuKey === item.key && isSubmenuTrigger && isStickySubmenu;
    const isCascadingSubmenuOpen = isOpen && !isStickySubmenu;
    const isValidPrefix = isValidElement(prefix);
    const isValidLabelSuffix = isValidElement(labelSuffix);
    // The suffix element is the submenu trigger icon(ChevronRight) or the selection item (checkbox, radio).
    const shouldRenderSuffixElement = isSubmenuTrigger || isValidPrefix;
    const shouldShowSelectionItem = !isValidPrefix && !isSearchedItem;
    const isLabelWrapping = useTextWrappingDetection(labelRef, hasMultilineOptions, [label, hasMultilineOptions, searchText]);
    const menuItemClasses = cx("flex pr-4 py-2 justify-between gap-2 keyboard-focus-ring", subText || (hasMultilineOptions && isLabelWrapping)
        ? "items-start"
        : "items-center", isDisabled && "cursor-not-allowed opacity-40", {
        "!bg-surface-primary-active": isCascadingSubmenuOpen,
    }, isInlineSubmenuActive
        ? "bg-surface-primary-active pl-3 border-l-4 border-active"
        : "bg-surface-primary-enabled pl-4", isArchived ? "archived-v2" : "", isArchived && !isDisabled ? "hover:archived-hover-v2" : "", isHovered && !isDisabled && "bg-surface-primary-hover cursor-pointer");
    const labelClasses = cx("text-body", isDisabled ? "text-disabled" : "text-primary", !hasMultilineOptions && "truncate");
    const subTextClasses = cx("text-body-s", isDisabled ? "text-disabled" : "text-secondary", !hasMultilineOptions && "truncate");
    const labelAndprefixWrapperClasses = cx("flex max-w-full", isSubTextPresent || (hasMultilineOptions && isLabelWrapping)
        ? "items-start"
        : "items-center", {
        "gap-2": isValidPrefix,
    }, "flex-1 min-w-0");
    const labelWrapperClasses = cx("flex gap-2 w-full", subText || hasMultilineOptions ? "items-start" : "items-center");
    const renderBadge = () => {
        if (!badgeCount)
            return null;
        return (React.createElement("div", { className: "flex items-center gap-1 flex-shrink-0" },
            React.createElement(Badge, { dsVersion: "2.0", type: "numeric", variant: "subtle", value: badgeCount })));
    };
    const renderPinIcon = () => {
        const isItemPinned = isPinEnabled && (pinnedItemKeys === null || pinnedItemKeys === void 0 ? void 0 : pinnedItemKeys.includes(item.key));
        if (!isPinEnabled)
            return null;
        const shouldShowPinOutlined = isSubmenuTrigger && isHovered && !isItemPinned;
        if (!isItemPinned && !shouldShowPinOutlined)
            return null;
        const RenderPin = isItemPinned ? PinFilled : PinOutlined;
        const iconClasses = cx(isItemPinned
            ? "!text-decorative-foreground-subtle-yellow"
            : "icon-primary");
        return (React.createElement("span", Object.assign({}, pinIconProps, { className: "inline-flex", "aria-hidden": true, ref: pinButtonRef, tabIndex: -1, "data-test-id": `${testId}-submenu-pin-button-${item.key}` }),
            React.createElement(RenderPin, { size: "xx-small", className: iconClasses })));
    };
    const renderLabelSuffix = () => {
        if (!isValidLabelSuffix)
            return null;
        return React.createElement("span", { className: "flex-shrink-0" }, labelSuffix);
    };
    if (isDivider) {
        return (React.createElement("li", Object.assign({}, separatorProps, { "aria-hidden": true, className: "border-t-1 my-1 border-secondary" })));
    }
    const renderTickIcon = () => {
        if (isSearchedItem && isItemSelected)
            return React.createElement(TickLargeOutlined, { className: "icon-primary" });
        return null;
    };
    const renderSelectionItemWrapper = (position) => {
        if (isSearchedItem || isSubmenuTrigger)
            return null;
        const renderAtRight = isValidPrefix && position === "right";
        const renderAtLeft = !isValidPrefix && position === "left";
        if (!renderAtRight && !renderAtLeft)
            return null;
        const props = {
            selectionType,
            isDisabled,
            isItemSelected,
            isIndeterminate,
        };
        return (React.createElement(ConditionalWrapper, { condition: shouldShowSelectionItem, wrapper: (children) => React.createElement("span", { className: "mr-2" }, children) }, renderSelectionItem(props)));
    };
    const renderSubMenuTrigger = () => {
        if (!isSubmenuTrigger)
            return null;
        return (React.createElement("span", { className: "inline-flex" },
            React.createElement(ChevronRightOutlined, { disabled: isDisabled })));
    };
    const listItemProps = Object.assign(Object.assign(Object.assign({}, mergeProps(menuItemProps, hoverProps, descriptionProps, labelProps)), (isStickySubmenu && { onKeyDown: handleKeyDown })), { "aria-labelledby": undefined });
    const _testId = buildTestId(testId, selectionType, isSubmenuTrigger, item.key, isDisabled, parent);
    return (React.createElement(Tooltip, { placement: "bottomLeft", overlayInnerStyle: { maxWidth: "260px" }, tooltip: disabledTooltip, visible: Boolean(isDisabled && disabledTooltip), dsVersion: "2.0" },
        React.createElement("li", Object.assign({}, listItemProps, { id: item.key, className: menuItemClasses, tabIndex: getTabIndex(isDisabled), ref: mergedTriggerRefAndItemRef, "data-test-id": _testId }),
            React.createElement("div", { className: labelAndprefixWrapperClasses },
                renderSelectionItemWrapper("left"),
                React.createElement(RenderPrefixElement, { prefix: prefix, isDisabled: isDisabled, iconSize: iconSize, isSubTextPresent: isSubTextPresent }),
                React.createElement("span", { className: cx("flex flex-col min-w-0 w-full") },
                    React.createElement("span", { className: labelWrapperClasses },
                        React.createElement("div", { className: cx("flex flex-1 min-w-0 gap-1", {
                                "items-center": !isSubTextPresent &&
                                    !(hasMultilineOptions && isLabelWrapping),
                            }) },
                            React.createElement(Tooltip, { visible: !isDisabled && showTooltipOnLabel, tooltip: label, placement: "bottomLeft", overlayInnerStyle: { maxWidth: "260px" }, dsVersion: "2.0" },
                                React.createElement("div", { dir: "auto", ref: labelRef, className: labelClasses }, getTextWithMatchingText(isMatchingTextEnabled, label, searchText))),
                            renderPinIcon(),
                            renderLabelSuffix()),
                        renderBadge()),
                    subText && (React.createElement(Tooltip, { visible: !isDisabled && showTooltipOnSubText, tooltip: subText, placement: "bottomLeft", overlayInnerStyle: { maxWidth: "260px" }, dsVersion: "2.0" },
                        React.createElement("div", { dir: "auto", ref: subTextRef, className: subTextClasses }, subText))))),
            shouldRenderSuffixElement && (React.createElement("div", { "aria-hidden": true, className: "flex relative items-center gap-1 flex-shrink-0" },
                renderSubMenuTrigger(),
                renderSelectionItemWrapper("right"),
                renderTickIcon())))));
}
//# sourceMappingURL=MenuItem.js.map
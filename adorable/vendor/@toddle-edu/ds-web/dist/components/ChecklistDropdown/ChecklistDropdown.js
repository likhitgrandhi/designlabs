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
import React, { cloneElement, forwardRef, useCallback, useEffect, useMemo, useRef, useState, } from "react";
import cx from "classnames";
import _ from "lodash";
import { useMenuTrigger } from "@react-aria/menu";
import { FocusScope } from "@react-aria/focus";
import { useInteractOutside } from "@react-aria/interactions";
import { Item, Section, useMenuTriggerState } from "react-stately";
// Common components
import { ReactAriaPopover as Popover } from "../Menu/ReactAriaPopover";
import { Menu } from "../Menu/Menu";
import { Button } from "../../deprecated/Button";
import { Divider } from "../Divider";
import { SearchInput } from "../../deprecated/SearchInput";
import { MenuContext } from "../Menu/Context/MenuContext";
import { useDOMRef, unwrapDOMRef } from "../../Utils/commonHelpers";
import { createMenuTrigger } from "../Filters/commonHelpers/utils";
import useFilteredItems from "../Filters/commonHelpers/useFilteredItems";
import { useTranslation } from "../../Utils/DSContext";
import mergeRefs from "../../Utils/mergeRefs";
export const ChecklistDropdownContainer = forwardRef((_a, ref) => {
    var _b;
    var { menuTrigger, placement = "bottom left", onPrimaryButtonClick, currentSelectedKeys, onSecondaryButtonClick, isSearchEnabled, setCurrentSelectedKeys, getPopupContainer, disabled = false, searchText, onSearchTextChange, placeholder, scrollContainerRef: externalScrollContainerRef, overlayClassName, checklistContainerClassName, state, selectedKeysChanged, setSelectedKeysChanged } = _a, props = __rest(_a, ["menuTrigger", "placement", "onPrimaryButtonClick", "currentSelectedKeys", "onSecondaryButtonClick", "isSearchEnabled", "setCurrentSelectedKeys", "getPopupContainer", "disabled", "searchText", "onSearchTextChange", "placeholder", "scrollContainerRef", "overlayClassName", "checklistContainerClassName", "state", "selectedKeysChanged", "setSelectedKeysChanged"]);
    const { items, isConfirmation = false, onChange, testId, showAllOption, allOptionLabel, allOptionPrefix, showSelectedOptionsOnTop, isMatchingTextEnabled, noResultLabel, noResultDescription, infiniteScrollLoader, hasMultilineOptions, checklistLabel, primaryButtonLabel, secondaryButtonLabel, } = props;
    const popoverRef = useRef(null);
    const domRef = useDOMRef(ref);
    const triggerRef = useRef(null);
    const menuRef = useRef(null);
    const internalScrollContainerRef = useRef(null);
    // Merge refs for the scroll container to support both external and internal refs
    // Internal ref is needed for scroll end detection
    const scrollContainerRef = mergeRefs(externalScrollContainerRef, internalScrollContainerRef);
    const menuTriggerRef = domRef || triggerRef;
    const rootOverlayDomRef = unwrapDOMRef(popoverRef);
    // Handle clicks outside the popover to close it
    useInteractOutside({
        ref: rootOverlayDomRef,
        onInteractOutside: (e) => {
            // Check if the click is on a tooltip element
            const target = e.target;
            const isTooltipClick = target.closest(".rc-tooltip, .rc-tooltip-v2");
            // Don't close if clicking on tooltip
            if (isTooltipClick)
                return;
            state.close();
        },
        isDisabled: !state.isOpen,
    });
    // Store a snapshot of selected keys when menu opens to prevent real-time reordering
    const [selectedKeysSnapshot, setSelectedKeysSnapshot] = useState(currentSelectedKeys);
    const { menuProps } = useMenuTrigger({ trigger: "press" }, state, menuTriggerRef);
    const menuContextValue = useMemo(() => (Object.assign(Object.assign({}, menuProps), { ref: menuRef, state,
        menuTriggerRef,
        searchText,
        isMatchingTextEnabled, isStickySubmenu: true, flatSelectionMode: true })), [menuProps, state, menuTriggerRef, searchText, isMatchingTextEnabled]);
    // Update snapshot ONLY when menu opens, not when selections change
    // This prevents real-time reordering during active selection
    useEffect(() => {
        setSelectedKeysSnapshot((prevSnapshot) => {
            if (state.isOpen) {
                return currentSelectedKeys;
            }
            return prevSnapshot;
        });
        setSelectedKeysChanged(false);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state.isOpen]); // Only depend on isOpen, not currentSelectedKeys
    // Sync internal state with props when confirmation mode changes state
    useEffect(() => {
        if (isConfirmation && state.isOpen) {
            setCurrentSelectedKeys(props.selectedItemKeys || []);
        }
    }, [state.isOpen, props.selectedItemKeys, isConfirmation]);
    // Setup scroll end detection for infinite scrolling
    useEffect(() => {
        const container = internalScrollContainerRef.current;
        if (!container || !props.onScrollEnd)
            return;
        const handleScroll = () => {
            const { scrollHeight, clientHeight, scrollTop } = container;
            // Trigger when user has scrolled to within 1px of the bottom
            if (scrollHeight - clientHeight - scrollTop < 1) {
                props.onScrollEnd();
            }
        };
        container.addEventListener("scroll", handleScroll);
        return () => {
            container.removeEventListener("scroll", handleScroll);
        };
    }, [props, internalScrollContainerRef]);
    const _menuTrigger = cloneElement(menuTrigger, {
        ref: menuTriggerRef,
        className: menuTrigger.props.className,
        onClick: () => {
            if (disabled)
                return;
            state.toggle();
        },
    });
    const renderFooter = () => {
        if (!isConfirmation)
            return null;
        const footerWrapperClassName = cx("flex items-center gap-4", "px-4 py-2.5", "border-t-1 border-secondary bg-surface-primary-enabled");
        return (React.createElement("div", { className: footerWrapperClassName },
            React.createElement(Button, { dsVersion: "2.0", variant: "neutral", type: "outlined", isFullWidth: true, testId: `${testId}-secondary`, onClick: () => {
                    if (onSecondaryButtonClick) {
                        onSecondaryButtonClick();
                        state.close();
                    }
                } }, secondaryButtonLabel),
            React.createElement(Button, { dsVersion: "2.0", variant: "progressive", isFullWidth: true, testId: `${testId}-primary`, type: "fill", disabled: !selectedKeysChanged, onClick: () => {
                    if (onPrimaryButtonClick) {
                        onPrimaryButtonClick();
                    }
                    state.close();
                } }, primaryButtonLabel)));
    };
    // Use snapshot for sorting to prevent real-time reordering during selection
    // This ensures items only reorder when menu is reopened, not during active selection
    // sortSelectedOptions should only work when showSelectedOptionsOnTop is true
    const shouldSortSelectedOptions = showSelectedOptionsOnTop && ((_b = props.sortSelectedOptions) !== null && _b !== void 0 ? _b : false);
    const filteredItems = useFilteredItems(items || [], searchText || "", showSelectedOptionsOnTop, shouldSortSelectedOptions, selectedKeysSnapshot, undefined, // No parent key needed in flat mode
    showAllOption
        ? {
            isSelectAllEnabled: showAllOption,
            allOptionsLabel: allOptionLabel,
            allOptionsPrefix: allOptionPrefix,
            parentKey: "checklist-select-all", // Dummy parent key required for select all item
        }
        : undefined, isMatchingTextEnabled, false);
    return (React.createElement(React.Fragment, null,
        _menuTrigger,
        React.createElement(MenuContext.Provider, { value: menuContextValue }, state.isOpen && (React.createElement(Popover, { ref: popoverRef, menuTriggerRef: menuTriggerRef, placement: placement, scrollRef: menuRef, state: state, triggerRef: menuTriggerRef, getPopupContainer: getPopupContainer, style: { zIndex: 1150 }, className: overlayClassName },
            React.createElement("div", { className: cx("flex flex-col rounded-2 overflow-hidden", { "py-1.5": !isConfirmation, "pt-2": isConfirmation }, checklistContainerClassName), style: { maxWidth: "320px" } },
                checklistLabel && !isSearchEnabled && (React.createElement("div", { className: "px-4 pt-2 pb-1 text-left text-primary text-label", dir: "auto" }, checklistLabel)),
                isSearchEnabled && (React.createElement("div", { className: "pb-1" },
                    React.createElement(SearchInput, { placeholder: placeholder, dsVersion: "2.0", isDropdownSearch: true, autoFocus: true, onChange: onSearchTextChange, testId: testId }),
                    React.createElement(Divider, { dsVersion: "2.0" }))),
                React.createElement("div", { ref: scrollContainerRef, className: "max-h-72 overflow-auto" },
                    React.createElement(FocusScope, { autoFocus: !isSearchEnabled },
                        React.createElement(Menu, Object.assign({}, props, menuProps, { showSectionHeaderCheckbox: true, onChange: onChange, hasMultilineOptions: hasMultilineOptions, selectedItemKeys: currentSelectedKeys, items: filteredItems, selectionMode: "multiple", testId: `${testId}-menu`, isMatchingTextEnabled: isMatchingTextEnabled, flatSelectionMode: true }))),
                    infiniteScrollLoader && (React.createElement("div", { className: "flex justify-center py-2" }, infiniteScrollLoader)),
                    filteredItems.length === 0 && isSearchEnabled && (React.createElement("div", { className: "flex flex-col items-center justify-center gap-1 text-center py-3 px-4 h-40 text-secondary" },
                        React.createElement("div", { className: "text-label-l max-w-[320px]", dir: "auto" }, noResultLabel),
                        noResultDescription && (React.createElement("div", { className: "text-body max-w-[320px]", dir: "auto" }, noResultDescription))))),
                renderFooter()))))));
});
export const ChecklistDropdown = (props) => {
    const t = useTranslation(props.lang);
    const { allOptionLabel = t("all"), allOptionPrefix, checklistContainerClassName, checklistLabel, children, disabled, getPopupContainer, hasMultilineOptions = false, isConfirmation = false, isMatchingTextEnabled = false, isSearchEnabled, infiniteScrollLoader, noResultDescription, noResultLabel = t("no_result"), onChange, onScrollEnd, onSearchTextChange, onOpenChange, options, overlayClassName, placement = "bottom left", placeholder = t("search"), primaryButtonLabel = t("done"), scrollContainerRef, secondaryButtonLabel = t("cancel"), isSelectAllEnabled, showSelectedOptionsOnTop = true, testId, selectedKeys = [], } = props;
    const [searchText, setSearchText] = useState("");
    const [currentSelectedKeys, setCurrentSelectedKeys] = useState(selectedKeys);
    const [selectedKeysChanged, setSelectedKeysChanged] = useState(false);
    const handleOpenChangeCallback = useCallback((isOpen) => {
        onOpenChange === null || onOpenChange === void 0 ? void 0 : onOpenChange(isOpen);
        setSearchText((prev) => (isOpen ? prev : ""));
        setCurrentSelectedKeys((prevKeys) => {
            if (isOpen) {
                // Sync with prop when opening to ensure latest selection is shown
                return selectedKeys;
            }
            if (isConfirmation) {
                // Reset to prop when closing without committing (cancel/escape)
                return selectedKeys;
            }
            return prevKeys;
        });
    }, [onOpenChange, isConfirmation, selectedKeys]);
    // Initialize menu trigger state
    const state = useMenuTriggerState({
        onOpenChange: handleOpenChangeCallback,
    });
    const handleSelectedItemChange = useCallback((newSelectedKeys) => {
        let selectedKeysAreEqual = false;
        setCurrentSelectedKeys((prevKeys) => {
            if (isConfirmation) {
                selectedKeysAreEqual = _.isEqual(_.sortBy(newSelectedKeys, (key) => key.toString()), _.sortBy(selectedKeys, (key) => key.toString()));
                return newSelectedKeys;
            }
            // Call onChange directly with the Key[] array
            onChange === null || onChange === void 0 ? void 0 : onChange(newSelectedKeys);
            return prevKeys;
        });
        setSelectedKeysChanged(!selectedKeysAreEqual);
    }, [isConfirmation, selectedKeys, onChange]);
    const onPrimaryButtonClick = useCallback(() => {
        if (!isConfirmation)
            return;
        // Call onChange directly with the Key[] array
        onChange === null || onChange === void 0 ? void 0 : onChange(currentSelectedKeys);
    }, [isConfirmation, currentSelectedKeys, onChange]);
    const onSecondaryButtonClick = () => {
        state.close();
    };
    const handleSearchTextChange = useCallback((text) => {
        setSearchText(text);
        onSearchTextChange === null || onSearchTextChange === void 0 ? void 0 : onSearchTextChange(text);
    }, [onSearchTextChange]);
    const menuTRef = useRef(null);
    const menuTrigger = useMemo(() => createMenuTrigger(children, state.isOpen, disabled, menuTRef), [children, state.isOpen, disabled]);
    const _currentSelectedKeys = useMemo(() => (isConfirmation ? currentSelectedKeys : selectedKeys), [isConfirmation, currentSelectedKeys, selectedKeys]);
    const renderMenuItems = (item) => {
        // Handle grouped options (sections)
        if (item.isItemGroup && item.options) {
            return (React.createElement(Section, Object.assign({}, item, { key: item.key, title: item.label }), item.options.map((childItem) => renderMenuItems(Object.assign(Object.assign({}, childItem), { onChange: handleSelectedItemChange, testId })))));
        }
        return (React.createElement(Item, Object.assign({}, item, { key: item.key, textValue: item.label }), item.label));
    };
    return (React.createElement(ChecklistDropdownContainer, { allOptionLabel: allOptionLabel, allOptionPrefix: allOptionPrefix, checklistContainerClassName: checklistContainerClassName, checklistLabel: checklistLabel, currentSelectedKeys: _currentSelectedKeys, disabled: disabled, getPopupContainer: getPopupContainer, hasMultilineOptions: hasMultilineOptions, infiniteScrollLoader: infiniteScrollLoader || undefined, isConfirmation: isConfirmation, isMatchingTextEnabled: isMatchingTextEnabled, isSearchEnabled: isSearchEnabled, items: options, menuTrigger: menuTrigger, noResultDescription: noResultDescription, noResultLabel: noResultLabel, onChange: handleSelectedItemChange, onPrimaryButtonClick: onPrimaryButtonClick, onScrollEnd: onScrollEnd, onSearchTextChange: handleSearchTextChange, onSecondaryButtonClick: onSecondaryButtonClick, overlayClassName: overlayClassName, placement: placement, placeholder: placeholder, primaryButtonLabel: primaryButtonLabel, scrollContainerRef: scrollContainerRef, searchText: searchText, secondaryButtonLabel: secondaryButtonLabel, selectedItemKeys: _currentSelectedKeys, setCurrentSelectedKeys: setCurrentSelectedKeys, selectedKeysChanged: selectedKeysChanged, setSelectedKeysChanged: setSelectedKeysChanged, showAllOption: isSelectAllEnabled, showSelectedOptionsOnTop: showSelectedOptionsOnTop, sortSelectedOptions: props.sortSelectedOptions, state: state, testId: testId }, renderMenuItems));
};
ChecklistDropdownContainer.displayName = "ChecklistDropdown";
//# sourceMappingURL=ChecklistDropdown.js.map
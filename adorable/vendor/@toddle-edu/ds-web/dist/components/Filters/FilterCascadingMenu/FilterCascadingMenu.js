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
import React, { cloneElement, forwardRef, useEffect, useMemo, useRef, useState, } from "react";
import cx from "classnames";
import _ from "lodash";
import { useMenuTrigger } from "@react-aria/menu";
import { useInteractOutside } from "@react-aria/interactions";
import { Item, Section, useMenuTriggerState } from "react-stately";
// Common components
import { ReactAriaPopover as Popover } from "../../Menu/ReactAriaPopover";
import { Menu } from "../../Menu/Menu";
import { Submenu as SubmenuItem } from "../../Menu/SubMenuItem";
import { Button } from "../../../deprecated/Button";
import { unwrapDOMRef, useDOMRef } from "../../../Utils/commonHelpers";
// Local Helpers
import { createMenuTrigger, FILTER_MENU_CASCADING_MAX_HEIGHT, FILTER_MENU_CASCADING_WIDTH, } from "../commonHelpers/utils";
import { MenuContext } from "../../Menu/Context/MenuContext";
import { SearchInput } from "../../../deprecated/SearchInput";
import useFilteredItems from "../commonHelpers/useFilteredItems";
import { renderNoResultLabel } from "../../Menu/commonHelpers/utils";
// This flag is used to give context to our <Menu/> component that if
// submenu is sticky(FilterInlineMenu) or cascading menu.
const IS_STICKY_SUBMENU = false;
const PARENT_SEARCH_ITEM_KEY = "root";
export const FilterMenuContainer = forwardRef((_a, ref) => {
    var { menuTrigger, isResetAllEnabled = true, placement = "bottom right", handleResetAll, getPopupContainer, disabled = false } = _a, props = __rest(_a, ["menuTrigger", "isResetAllEnabled", "placement", "handleResetAll", "getPopupContainer", "disabled"]);
    const { pinnedKeys, items, onChange, selectedItemKeys, isSearchEnabled, noResultLabel, noResultDescription, isMatchingTextEnabled, onSearchTextChange, searchText: _searchText, resetButtonText = "Reset all", disabledSearch = [], testId, } = props;
    const state = useMenuTriggerState(props);
    const [searchText, setSearchText] = useState("");
    const [finalOptions, setFinalOptions] = useState(items);
    const [popoverContainer, setPopoverContainer] = useState(null);
    const popoverRef = useRef(null);
    const domRef = useDOMRef(ref);
    const triggerRef = useRef(null);
    const menuRef = useRef(null);
    const handleSearchTextChange = (text) => {
        if (onSearchTextChange) {
            /* PARENT_SEARCH_ITEM_KEY marks the root menu being searched to simplify root data handling. */
            onSearchTextChange(PARENT_SEARCH_ITEM_KEY, text);
            return;
        }
        setSearchText(text);
    };
    const finalSearchText = useMemo(() => {
        return _.isEmpty(_searchText)
            ? searchText
            : _searchText[PARENT_SEARCH_ITEM_KEY];
    }, [_searchText, searchText]);
    const submenuContainerRef = useRef(null);
    const menuTriggerRef = domRef || triggerRef;
    const { menuTriggerProps, menuProps } = useMenuTrigger({ trigger: "press" }, state, menuTriggerRef);
    const { onPress, onPressStart, preventFocusOnPress } = menuTriggerProps, remainingMenuTriggerProps = __rest(menuTriggerProps, ["onPress", "onPressStart", "preventFocusOnPress"]);
    const rootOverlayDomRef = unwrapDOMRef(popoverRef);
    // Handle clicks outside the menu to close it
    // Only active when menu is open and no submenus are expanded
    useInteractOutside({
        ref: rootOverlayDomRef,
        onInteractOutside: () => {
            state.close();
        },
        isDisabled: !state.isOpen,
    });
    const _menuTrigger = cloneElement(menuTrigger, Object.assign(Object.assign({}, remainingMenuTriggerProps), { ref: menuTriggerRef, className: menuTrigger.props.className, onClick: () => {
            if (disabled)
                return;
            state.toggle();
        } }));
    const filteritems = useFilteredItems(items, finalSearchText, false, false, selectedItemKeys, undefined, {}, isMatchingTextEnabled, true // isFilterSearch = true, which build breadcrumbs for nested items to show in level one (parent > child)
    );
    const isMenuOpen = state.isOpen;
    useEffect(() => {
        setFinalOptions(() => {
            if (isMenuOpen) {
                return filteritems;
            }
            else {
                return items;
            }
        });
        setSearchText((prev) => {
            if (!isMenuOpen)
                return "";
            return prev;
        });
        // only these two values are relevant to determine the filtered items
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [finalSearchText, isMenuOpen]);
    const shouldDisplayClearAllButton = (() => {
        return (Object.keys(selectedItemKeys).length > 0 && finalOptions.length > 0);
    })();
    const renderResetAllButton = () => {
        if (!isResetAllEnabled || !shouldDisplayClearAllButton) {
            return null;
        }
        const buttonClassName = "no-underline";
        const wrapperClasses = cx("w-full", "bg-surface-primary-enabled border-t-1 border-secondary", "px-4 py-2 rounded-b-2 mb-1");
        return (React.createElement("div", { className: wrapperClasses },
            React.createElement(Button, { dsVersion: "2.0", variant: "progressive", type: "inline", className: buttonClassName, onClick: handleResetAll, testId: `${testId}-filter-menu-reset` }, resetButtonText)));
    };
    const isRootSearchEnabled = isSearchEnabled && !disabledSearch.includes("root");
    const menuWrapperClassName = cx("flex flex-col", "pt-2 rounded-2", "bg-surface-primary-enabled");
    const scrollableContentClassName = cx("flex-1 overflow-auto rounded-b-2", {
        "pt-1": isRootSearchEnabled,
    }, shouldDisplayClearAllButton ? "pb-1" : "pb-2");
    const searchInputWrapperClassName = "pb-1 border-b-1 border-secondary";
    const menuStyles = {
        width: FILTER_MENU_CASCADING_WIDTH,
        maxHeight: FILTER_MENU_CASCADING_MAX_HEIGHT,
    };
    const shouldAutoFocusFirstItemInMenu = isRootSearchEnabled
        ? false
        : "first";
    const menuContextValue = useMemo(() => (Object.assign(Object.assign({}, menuProps), { ref: menuRef, state,
        menuTriggerRef,
        submenuContainerRef,
        isMatchingTextEnabled, submenuLevel: 0, isStickySubmenu: IS_STICKY_SUBMENU })), [
        menuProps,
        menuRef,
        state,
        menuTriggerRef,
        submenuContainerRef,
        isMatchingTextEnabled,
    ]);
    return (React.createElement(React.Fragment, null,
        _menuTrigger,
        React.createElement(MenuContext.Provider, { value: menuContextValue }, isMenuOpen && (React.createElement(Popover, { ref: popoverRef, menuTriggerRef: menuTriggerRef, style: { zIndex: 1150 }, placement: placement, scrollRef: menuRef, state: state, triggerRef: menuTriggerRef, getPopupContainer: getPopupContainer, className: "relative" },
            React.createElement("div", { className: menuWrapperClassName, 
                /*
                  the below aria attributes are to inform screen readers that this is a dialog
                  so the screen reader cursor get's into the dialog when it opens
                */
                role: "dialog", "aria-modal": "true", "aria-label": "Filter Menu", style: menuStyles },
                isRootSearchEnabled && (React.createElement("div", { className: searchInputWrapperClassName },
                    React.createElement(SearchInput, { placeholder: "Search", dsVersion: "2.0", value: finalSearchText, isDropdownSearch: true, autoFocus: true, onChange: handleSearchTextChange }))),
                React.createElement("div", { className: scrollableContentClassName },
                    React.createElement(Menu, Object.assign({}, props, menuProps, { onChange: onChange, selectedItemKeys: selectedItemKeys, autoFocus: shouldAutoFocusFirstItemInMenu, popoverContainer: popoverContainer, pinnedKeys: pinnedKeys, items: finalOptions, hasMultilineOptions: false, testId: `${testId}-filter-menu`, "aria-labelledby": undefined })),
                    renderNoResultLabel(finalOptions.length, isSearchEnabled, noResultLabel, noResultDescription, IS_STICKY_SUBMENU)),
                renderResetAllButton()),
            isMenuOpen && React.createElement("div", { ref: setPopoverContainer }))))));
});
export const FilterCascadingMenu = (props) => {
    const { options: items, children, selectedItemKeys, pinnedKeys, testId, disabled, disabledSearch = [], isSearchEnabled, onChange, onOpenChange, onPinKeysChange, onResetSelection, } = props;
    const [isActivated, setIsActivated] = useState(false);
    const [currentSelectedKeys, setCurrentSelectedKeys] = useState(selectedItemKeys);
    useEffect(() => {
        setCurrentSelectedKeys(selectedItemKeys);
    }, [selectedItemKeys]);
    const handleSelectedItemChange = (selectedKeys) => {
        onChange === null || onChange === void 0 ? void 0 : onChange(selectedKeys);
    };
    const handleResetAll = (e) => {
        onChange === null || onChange === void 0 ? void 0 : onChange({});
        onResetSelection === null || onResetSelection === void 0 ? void 0 : onResetSelection(e);
    };
    const renderMenuItems = (item) => {
        var _a, _b;
        if (item.isItemGroup && item.options) {
            return (React.createElement(Section, Object.assign({}, item, { key: item.key, title: item.label }), item.options.map((childItem) => renderMenuItems(Object.assign(Object.assign(Object.assign({}, childItem), props), { onChange: handleSelectedItemChange, testId: `${testId}-filter-menu` })))));
        }
        if (item.options) {
            // checks for disabling search for specific submenu items
            const shouldEnableSearch = (() => {
                return isSearchEnabled && !disabledSearch.includes(item.key);
            })();
            return (React.createElement(SubmenuItem, Object.assign({}, props, { isStickySubmenu: IS_STICKY_SUBMENU, items: item.options, isSearchEnabled: shouldEnableSearch, key: item.key, testId: `${testId}-filter-menu` }),
                React.createElement(Item, Object.assign({}, item, { key: item.key, textValue: (_a = item.label) === null || _a === void 0 ? void 0 : _a.toString() }), item.label),
                React.createElement(Menu, Object.assign({}, props, { onChange: handleSelectedItemChange, selectedItemKeys: currentSelectedKeys, items: item.options, hasMultilineOptions: false, 
                    // ensure that the menu can handle multiple selections,
                    // because selecting an item, it closes the menu
                    selectionMode: "multiple", testId: `${testId}-filter-menu` }), (item) => renderMenuItems(item))));
        }
        return (React.createElement(Item, Object.assign({}, item, { key: item.key, textValue: (_b = item.label) === null || _b === void 0 ? void 0 : _b.toString() }), item.label));
    };
    const menuTRef = useRef(null);
    const menuTrigger = createMenuTrigger(children, isActivated, disabled, menuTRef);
    const handleOpenChange = (isOpen) => {
        setIsActivated(isOpen);
        if (onOpenChange) {
            onOpenChange(isOpen);
        }
    };
    return (React.createElement(FilterMenuContainer, Object.assign({}, props, { onOpenChange: handleOpenChange, menuTrigger: menuTrigger, items: items, selectionMode: "multiple", onChange: handleSelectedItemChange, pinnedKeys: pinnedKeys, onPinKeysChange: onPinKeysChange, handleResetAll: handleResetAll }), (item) => {
        return renderMenuItems(item);
    }));
};
FilterMenuContainer.displayName = "FilterMenu";
//# sourceMappingURL=FilterCascadingMenu.js.map
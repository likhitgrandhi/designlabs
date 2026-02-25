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
import { useMenuTrigger } from "@react-aria/menu";
import { useInteractOutside } from "@react-aria/interactions";
import { Item, Section, useMenuTriggerState } from "react-stately";
import { FocusScope } from "@react-aria/focus";
// Common components
import { ReactAriaPopover as Popover } from "../../Menu/ReactAriaPopover";
import { Menu } from "../../Menu/Menu";
import { Submenu as SubmenuItem } from "../../Menu/SubMenuItem";
import { Button } from "../../../deprecated/Button";
import { unwrapDOMRef, useDOMRef } from "../../../Utils/commonHelpers";
// Local Helpers
import { createMenuTrigger, FILTER_MENU_HEIGHT, FILTER_MENU_WIDTH, } from "../commonHelpers/utils";
import { MenuContext } from "../../Menu/Context/MenuContext";
export const FilterMenuContainer = forwardRef((_a, ref) => {
    var { menuTrigger, isResetAllEnabled = true, placement = "bottom right", onApplyClick, handleResetAll, currentSelectedKeys, handleCancelClick, setCurrentSelectedKeys, getPopupContainer, disabled = false } = _a, props = __rest(_a, ["menuTrigger", "isResetAllEnabled", "placement", "onApplyClick", "handleResetAll", "currentSelectedKeys", "handleCancelClick", "setCurrentSelectedKeys", "getPopupContainer", "disabled"]);
    const { pinnedKeys, items, isConfirmation = false, onChange, selectedItemKeys, testId, resetButtonText = "Reset all", } = props;
    const state = useMenuTriggerState(props);
    const popoverRef = useRef(null);
    const domRef = useDOMRef(ref);
    const triggerRef = useRef(null);
    const menuRef = useRef(null);
    const submenuContainerRef = useRef(null);
    const menuTriggerRef = domRef || triggerRef;
    const { menuProps } = useMenuTrigger({ trigger: "press" }, state, menuTriggerRef);
    useEffect(() => {
        setCurrentSelectedKeys((prev) => {
            if (isConfirmation && state.isOpen) {
                return selectedItemKeys;
            }
            return prev;
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state.isOpen, selectedItemKeys]); // only these two dependencies are needed rest can be ignored to avoid unwanted re-renders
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
    const _menuTrigger = cloneElement(menuTrigger, {
        ref: menuTriggerRef,
        className: menuTrigger.props.className,
        onClick: () => {
            if (disabled)
                return;
            state.toggle();
        },
    });
    const shouldDisplayClearAllButton = (() => {
        if (!isResetAllEnabled || !currentSelectedKeys)
            return false;
        return Object.keys(currentSelectedKeys).length > 0;
    })();
    const renderResetAllButton = () => {
        if (!isResetAllEnabled || !shouldDisplayClearAllButton) {
            return null;
        }
        const buttonClassName = cx("no-underline py-1", {
            "px-4": !isConfirmation,
        });
        return (React.createElement(Button, { dsVersion: "2.0", variant: "progressive", type: "inline", className: buttonClassName, onClick: handleResetAll, testId: `${testId}-filter-menu-reset` }, resetButtonText));
    };
    const renderFooter = () => {
        if (!isConfirmation)
            return null;
        const footerWrapperClassName = cx("flex items-center", "rounded-bl-2 rounded-br-2 px-4 py-3", "border-t-1 border-secondary bg-surface-primary-enabled", shouldDisplayClearAllButton ? "justify-between" : "justify-end");
        return (React.createElement("div", { className: footerWrapperClassName },
            renderResetAllButton(),
            React.createElement("div", { className: "flex gap-2" },
                React.createElement(Button, { dsVersion: "2.0", variant: "neutral", type: "outlined", testId: `${testId}-filter-menu-cancel`, onClick: () => {
                        if (handleCancelClick) {
                            handleCancelClick();
                            state.close();
                        }
                    } }, "Cancel"),
                React.createElement(Button, { dsVersion: "2.0", variant: "progressive", testId: `${testId}-filter-menu-apply`, type: "fill", onClick: () => {
                        if (onApplyClick) {
                            onApplyClick();
                        }
                        state.close();
                    } }, "Apply"))));
    };
    const menuWrapperClassName = cx("flex flex-col justify-between flex-shrink-0", "py-2 border-r-1 border-secondary rounded-bl-2 rounded-tl-2", "bg-surface-primary-enabled overflow-auto");
    const menuContextValue = useMemo(() => (Object.assign(Object.assign({}, menuProps), { ref: menuRef, state,
        menuTriggerRef,
        submenuContainerRef, isStickySubmenu: true })), [menuProps, menuRef, state, menuTriggerRef, submenuContainerRef]);
    return (React.createElement(React.Fragment, null,
        _menuTrigger,
        React.createElement(MenuContext.Provider, { value: menuContextValue }, state.isOpen && (React.createElement(Popover, { ref: popoverRef, menuTriggerRef: menuTriggerRef, style: { zIndex: 1150, height: FILTER_MENU_HEIGHT }, placement: placement, scrollRef: menuRef, state: state, triggerRef: menuTriggerRef, getPopupContainer: getPopupContainer },
            React.createElement("div", { className: "flex flex-col h-full", role: "dialog", "aria-modal": "true", "aria-label": "Filter Menu" },
                React.createElement("div", { className: "flex flex-1 min-h-0" },
                    React.createElement("div", { className: menuWrapperClassName, style: { width: FILTER_MENU_WIDTH } },
                        React.createElement(FocusScope, { autoFocus: true },
                            React.createElement(Menu, Object.assign({}, props, menuProps, { onChange: onChange, hasMultilineOptions: false, selectedItemKeys: currentSelectedKeys, pinnedKeys: pinnedKeys, items: items, testId: `${testId}-filter-menu`, "aria-labelledby": undefined }))),
                        !isConfirmation && renderResetAllButton()),
                    React.createElement("div", { className: "bg-surface-primary-enabled w-[344px] rounded-br-2 rounded-tr-2", ref: submenuContainerRef })),
                renderFooter()))))));
});
export const FilterMenuInline = (props) => {
    const { options: items, children, selectedItemKeys, pinnedKeys, isConfirmation = false, testId, disabled, onChange, onOpenChange, onPinKeysChange, onResetSelection, isSearchEnabled, disabledSearch = [], } = props;
    const [isActivated, setIsActivated] = useState(false);
    const [currentSelectedKeys, setCurrentSelectedKeys] = useState(selectedItemKeys);
    useEffect(() => {
        setCurrentSelectedKeys(selectedItemKeys);
    }, [selectedItemKeys]);
    const handleSelectedItemChange = (selectedKeys) => {
        setCurrentSelectedKeys((prevKeys) => {
            if (isConfirmation) {
                return selectedKeys;
            }
            else {
                onChange === null || onChange === void 0 ? void 0 : onChange(selectedKeys);
                return prevKeys;
            }
        });
    };
    const handleApplyClick = () => {
        if (isConfirmation) {
            onChange === null || onChange === void 0 ? void 0 : onChange(currentSelectedKeys);
        }
    };
    const handleCancelClick = () => {
        setCurrentSelectedKeys((prevKeys) => {
            if (isConfirmation) {
                onChange === null || onChange === void 0 ? void 0 : onChange(selectedItemKeys);
                return selectedItemKeys;
            }
            return prevKeys;
        });
    };
    const handleResetAll = (e) => {
        setCurrentSelectedKeys((prevKeys) => {
            if (isConfirmation) {
                return {};
            }
            else {
                onChange === null || onChange === void 0 ? void 0 : onChange({});
                return prevKeys;
            }
        });
        onResetSelection === null || onResetSelection === void 0 ? void 0 : onResetSelection(e);
    };
    const renderMenuItems = (item) => {
        if (item.isItemGroup && item.options) {
            return (React.createElement(Section, Object.assign({}, item, { key: item.key, title: item.label }), item.options.map((childItem) => renderMenuItems(Object.assign(Object.assign(Object.assign({}, childItem), props), { onChange: handleSelectedItemChange, testId: `${testId}-filter-menu` })))));
        }
        if (item.options) {
            // checks for disabling search for specific submenu items
            const shouldEnableSearch = (() => {
                return isSearchEnabled && !disabledSearch.includes(item.key);
            })();
            return (React.createElement(SubmenuItem, Object.assign({}, props, { isSearchEnabled: shouldEnableSearch, items: item.options, key: item.key, testId: `${testId}-filter-menu` }),
                React.createElement(Item, Object.assign({}, item, { key: item.key, textValue: item.label }), item.label),
                React.createElement(Menu, Object.assign({}, props, { onChange: handleSelectedItemChange, hasMultilineOptions: false, selectedItemKeys: currentSelectedKeys, items: item.options, 
                    // ensure that the menu can handle multiple selections,
                    // because selecting an item, it closes the menu
                    selectionMode: "multiple", testId: `${testId}-filter-menu` }), (item) => renderMenuItems(item))));
        }
        return (React.createElement(Item, Object.assign({}, item, { key: item.key, textValue: item.label }), item.label));
    };
    const menuTRef = useRef(null);
    const cloneChildren = cloneElement(children, {
        "aria-expanded": isActivated,
        "aria-haspopup": true,
    });
    const menuTrigger = createMenuTrigger(cloneChildren, isActivated, disabled, menuTRef);
    const handleOpenChange = (isOpen) => {
        setIsActivated(isOpen);
        if (onOpenChange) {
            onOpenChange(isOpen);
        }
    };
    const _currentSelectedKeys = isConfirmation
        ? currentSelectedKeys
        : selectedItemKeys;
    return (React.createElement(FilterMenuContainer, Object.assign({}, props, { onOpenChange: handleOpenChange, menuTrigger: menuTrigger, items: items, selectionMode: "multiple", currentSelectedKeys: _currentSelectedKeys, setCurrentSelectedKeys: setCurrentSelectedKeys, onChange: handleSelectedItemChange, pinnedKeys: pinnedKeys, onPinKeysChange: onPinKeysChange, onApplyClick: handleApplyClick, handleResetAll: handleResetAll, handleCancelClick: handleCancelClick }), (item) => {
        return renderMenuItems(item);
    }));
};
FilterMenuContainer.displayName = "FilterMenu";
//# sourceMappingURL=FilterMenuInline.js.map
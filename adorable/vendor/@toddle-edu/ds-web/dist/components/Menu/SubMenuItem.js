// React and React DOM
import React, { cloneElement, useEffect, useMemo, useRef, useState, } from "react";
import { createPortal } from "react-dom";
import cx from "classnames";
import { useSubmenuTriggerState } from "react-stately";
import { useSubmenuTrigger } from "@react-aria/menu";
import { mergeProps } from "@react-aria/utils";
import { FocusScope } from "@react-aria/focus";
// Common Helpers & Components
import { SearchInput } from "../../deprecated/SearchInput";
import { renderInfiniteScrollLoader, renderNoResultLabel, useScrollEndDetection, } from "./commonHelpers/utils";
// Local Helpers
import { MenuContext, SubmenuTriggerContext, useMenuContext, useMenuStateContext, } from "./Context/MenuContext";
import useFilteredItems from "../Filters/commonHelpers/useFilteredItems";
import { FILTER_MENU_CASCADING_WIDTH, FILTER_MENU_CASCADING_SUBMENU_MAX_HEIGHT, } from "../Filters/commonHelpers/utils";
import { ReactAriaPopover as Popover } from "./ReactAriaPopover";
import { ConditionalWrapper } from "../../Utils/commonHelpers";
const FILTER_SUBMENU_STYLES = {
    width: FILTER_MENU_CASCADING_WIDTH,
    height: "100%",
    maxHeight: "100%",
};
/**
 * Submenu component that renders a filterable submenu with search functionality
 * and select all options. Supports nested menu structure with proper accessibility.
 */
export function Submenu(props) {
    var _a, _b, _c;
    // Refs
    const triggerRef = useRef(null);
    const scrollContainerRef = useRef(null);
    const { children, targetKey, isSearchEnabled, items, noResultLabel = "No result found", noResultDescription, showSelectedOptionsOnTop = true, sortSelectedOptions = false, showSelectAllDivider = false, selectedItemKeys, isSelectAllEnabled = false, onScrollEnd, onSearchTextChange, infiniteScrollLoader, isStickySubmenu = true, isMatchingTextEnabled = false, searchText: _searchText, testId, } = props;
    const [menuTrigger, menu] = React.Children.toArray(children);
    const [searchText, setSearchText] = React.useState("");
    const finalSearchText = useMemo(() => {
        return _searchText && targetKey ? _searchText[targetKey] : searchText;
    }, [_searchText, targetKey, searchText]);
    const { menu: parentMenuRef, submenu: menuRef, rootMenuTriggerState, activeSubmenuKey, popoverContainer, state, } = useMenuStateContext();
    const { submenuLevel: parentLevel = 0, menuTriggerRef, submenuContainerRef, } = useMenuContext();
    const currentLevel = parentLevel + 1;
    const shouldBeOpen = activeSubmenuKey === targetKey;
    const parentItem = (() => {
        if (!targetKey) {
            return null;
        }
        return state.collection.getItem(targetKey);
    })();
    const selectionType = (_a = parentItem === null || parentItem === void 0 ? void 0 : parentItem.props) === null || _a === void 0 ? void 0 : _a.selectionType;
    const submenuTriggerState = useSubmenuTriggerState({
        triggerKey: targetKey || "",
    }, rootMenuTriggerState);
    const { submenuTriggerProps, submenuProps, popoverProps } = useSubmenuTrigger({
        parentMenuRef,
        submenuRef: menuRef,
    }, Object.assign({}, submenuTriggerState), triggerRef);
    useScrollEndDetection(scrollContainerRef, onScrollEnd, activeSubmenuKey);
    const handleSearch = (value) => {
        if (onSearchTextChange) {
            /*
              The targetKey here returned is done purposefully to help developers identify which submenu is being searched in.
              This would make it easier for them to manage data for each submenu efficiently.
             */
            onSearchTextChange(targetKey, value);
            return;
        }
        setSearchText(value);
    };
    const selectAllConfig = {
        isSelectAllEnabled: selectionType !== "radio" && isSelectAllEnabled,
        allOptionsLabel: (_b = parentItem === null || parentItem === void 0 ? void 0 : parentItem.props) === null || _b === void 0 ? void 0 : _b.allOptionsLabel,
        allOptionsPrefix: (_c = parentItem === null || parentItem === void 0 ? void 0 : parentItem.props) === null || _c === void 0 ? void 0 : _c.allOptionsPrefix,
        showSelectAllDivider,
        parentKey: targetKey,
    };
    const filteredItems = useFilteredItems(items, finalSearchText, showSelectedOptionsOnTop, sortSelectedOptions, selectedItemKeys, targetKey, selectAllConfig, isMatchingTextEnabled);
    const [finalOptions, setFinalOptions] = useState(items);
    useEffect(() => {
        setFinalOptions(() => {
            if (rootMenuTriggerState === null || rootMenuTriggerState === void 0 ? void 0 : rootMenuTriggerState.isOpen) {
                return filteredItems;
            }
            else {
                return items;
            }
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        rootMenuTriggerState === null || rootMenuTriggerState === void 0 ? void 0 : rootMenuTriggerState.isOpen,
        finalSearchText,
        isSelectAllEnabled,
        isSearchEnabled,
        showSelectAllDivider,
        items,
    ]);
    const renderFilterSubmenuContent = () => {
        if (!shouldBeOpen && isStickySubmenu)
            return null;
        const searchInputWrapperClassName = "py-1.5 border-b-1 border-secondary";
        const subMenuWrapperClassName = cx("flex-1 overflow-auto bg-surface-primary-enabled rounded-br-2 pt-1", {
            "pt-2 rounded-tr-2": !isSearchEnabled,
            "rounded-bl-2 pb-2": !isStickySubmenu,
            "rounded-tl-2": !isSearchEnabled && !isStickySubmenu,
        });
        const filterSubmenuContainerStyles = Object.assign(Object.assign({}, FILTER_SUBMENU_STYLES), (!isStickySubmenu && {
            maxHeight: FILTER_MENU_CASCADING_SUBMENU_MAX_HEIGHT,
        }));
        return (React.createElement("div", { className: "flex flex-col", style: filterSubmenuContainerStyles },
            isSearchEnabled && (React.createElement("div", { className: searchInputWrapperClassName },
                React.createElement(SearchInput, { dsVersion: "2.0", "aria-labelledby": targetKey, placeholder: "Search", value: finalSearchText, isDropdownSearch: true, onChange: handleSearch, autoFocus: true, testId: testId }))),
            React.createElement(ConditionalWrapper, { condition: isStickySubmenu, wrapper: (children) => {
                    return (React.createElement(FocusScope, { autoFocus: !isSearchEnabled }, children));
                } },
                React.createElement("div", { ref: scrollContainerRef, className: subMenuWrapperClassName },
                    cloneElement(menu, {
                        items: finalOptions,
                        selectionMode: "multiple",
                        "aria-labelledby": targetKey,
                    }),
                    renderInfiniteScrollLoader(infiniteScrollLoader))),
            renderNoResultLabel(finalOptions.length, isSearchEnabled, noResultLabel, noResultDescription, isStickySubmenu)));
    };
    const renderSubmenuPortal = () => {
        if (!(submenuContainerRef === null || submenuContainerRef === void 0 ? void 0 : submenuContainerRef.current)) {
            return null;
        }
        return createPortal(renderFilterSubmenuContent(), submenuContainerRef.current);
    };
    const renderSubmenuContent = () => {
        if (isStickySubmenu) {
            return renderSubmenuPortal();
        }
        if (submenuTriggerState.isOpen) {
            return (React.createElement(Popover, Object.assign({}, popoverProps, { triggerRef: triggerRef, container: popoverContainer, scrollRef: menuRef, state: submenuTriggerState, style: { zIndex: 1150 }, placement: "end top" }), renderFilterSubmenuContent()));
        }
        return null;
    };
    const submenuTriggerContextValue = useMemo(() => (Object.assign(Object.assign({ triggerRef }, submenuTriggerProps), (isStickySubmenu && {
        "aria-expanded": shouldBeOpen,
    }))), [triggerRef, submenuTriggerProps, shouldBeOpen, isStickySubmenu]);
    const menuContextValue = useMemo(() => (Object.assign(Object.assign({}, mergeProps(submenuProps, Object.assign({ ref: menuRef }, (isSearchEnabled ? { autoFocus: false } : {})))), { submenuLevel: currentLevel, searchText: finalSearchText, isStickySubmenu,
        isMatchingTextEnabled,
        selectionType,
        menuTriggerRef })), [
        submenuProps,
        menuRef,
        isSearchEnabled,
        currentLevel,
        finalSearchText,
        isStickySubmenu,
        isMatchingTextEnabled,
        selectionType,
        menuTriggerRef,
    ]);
    return (React.createElement(React.Fragment, null,
        React.createElement(SubmenuTriggerContext.Provider, { value: submenuTriggerContextValue }, menuTrigger),
        React.createElement(MenuContext.Provider, { value: menuContextValue }, renderSubmenuContent())));
}
/**
 * Static method for collection node generation used by React Stately
 */
Submenu.getCollectionNode = function* (props) {
    const childArray = [];
    React.Children.forEach(props.children, (child) => {
        if (React.isValidElement(child)) {
            childArray.push(child);
        }
    });
    const [trigger] = childArray;
    const [, content] = props.children;
    yield {
        element: cloneElement(trigger, Object.assign(Object.assign({}, trigger.props), { label: trigger.props.children, hasChildItems: true, isTrigger: true })),
        wrapper: (element) => {
            return (React.createElement(Submenu, Object.assign({}, props, { key: element.key, targetKey: element.key }),
                element,
                content));
        },
    };
};
//# sourceMappingURL=SubMenuItem.js.map
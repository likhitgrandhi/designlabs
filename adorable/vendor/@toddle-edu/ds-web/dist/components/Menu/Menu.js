import React, { forwardRef, useContext, useEffect, useRef, useState, useMemo, } from "react";
import cx from "classnames";
// React Aria and React Stately
import { useTreeState } from "react-stately";
import { mergeProps, useSyncRef } from "@react-aria/utils";
import { useMenu } from "@react-aria/menu";
// Local Helpers
import { processMenuItems } from "./commonHelpers/utils";
import { MenuItem } from "./MenuItem";
import { MenuSection } from "./MenuSection";
import { MenuContext, MenuStateContext, useMenuStateContext, } from "./Context/MenuContext";
// Common Helpers
import { useDOMRef } from "../../Utils/commonHelpers";
const Menu = forwardRef((props, ref) => {
    const contextProps = useContext(MenuContext);
    const parentMenuContext = useMenuStateContext();
    const { rootMenuTriggerState } = parentMenuContext || {
        rootMenuTriggerState: contextProps.state,
    };
    const { isStickySubmenu = true } = contextProps;
    const { selectedItemKeys, pinnedKeys, popoverContainer, showSectionHeaderCheckbox = false, flatSelectionMode = false, onChange, "aria-labelledby": ariaLabelledby, } = props;
    const [activeSubmenuKey, setActiveSubmenuKey] = useState(null);
    const processedItems = useMemo(() => {
        if (!props.items)
            return undefined;
        return processMenuItems([...props.items], props);
    }, [props]);
    const mergedContextAndProps = useMemo(() => (Object.assign(Object.assign({}, mergeProps(contextProps, props)), { items: processedItems, shouldUseVirtualFocus: isStickySubmenu })), [contextProps, props, processedItems, isStickySubmenu]);
    const state = useTreeState(mergedContextAndProps);
    const domRef = useDOMRef(ref);
    const submenuRef = useRef(null);
    const { menuProps } = useMenu(mergedContextAndProps, state, domRef);
    useSyncRef(contextProps, domRef);
    const [leftOffset, setLeftOffset] = useState({ left: 0 });
    const prevPopoverContainer = useRef(null);
    useEffect(() => {
        if (state.collection && !activeSubmenuKey) {
            const firstKey = state.collection.getFirstKey();
            setActiveSubmenuKey(firstKey);
        }
    }, [state.collection, activeSubmenuKey]);
    useEffect(() => {
        if (popoverContainer &&
            prevPopoverContainer.current !== popoverContainer) {
            prevPopoverContainer.current = popoverContainer;
            const { left } = popoverContainer.getBoundingClientRect();
            setLeftOffset({ left: -1 * left });
        }
    }, [leftOffset, popoverContainer]);
    const dropdownMenuClasses = cx("unstyled-list rounded-b-2", {
        "pb-2": isStickySubmenu && !flatSelectionMode,
    });
    const menuStateContextValue = useMemo(() => ({
        menu: domRef,
        popoverContainer: popoverContainer,
        submenu: submenuRef,
        rootMenuTriggerState,
        state,
        selectedItemKeys: selectedItemKeys,
        pinnedItemKeys: pinnedKeys,
        activeSubmenuKey,
        setActiveSubmenuKey,
        showSectionHeaderCheckbox,
        flatSelectionMode,
        onChange,
    }), [
        domRef,
        popoverContainer,
        submenuRef,
        rootMenuTriggerState,
        state,
        selectedItemKeys,
        pinnedKeys,
        activeSubmenuKey,
        setActiveSubmenuKey,
        showSectionHeaderCheckbox,
        flatSelectionMode,
        onChange,
    ]);
    return (React.createElement(MenuStateContext.Provider, { value: menuStateContextValue },
        React.createElement("ul", Object.assign({}, menuProps, { "aria-labelledby": ariaLabelledby, ref: domRef, className: dropdownMenuClasses, style: Object.assign({}, menuProps.style), tabIndex: -1 }), [...state.collection].map((item) => {
            const itemWithLevel = Object.assign({}, item);
            if (itemWithLevel.type === "section") {
                return (React.createElement(MenuSection, { key: itemWithLevel.key, section: itemWithLevel, state: state }));
            }
            let menuItem = (React.createElement(MenuItem, { key: itemWithLevel.key, item: itemWithLevel, state: state }));
            if (itemWithLevel.wrapper) {
                menuItem = itemWithLevel.wrapper(menuItem);
            }
            return menuItem;
        }))));
});
Menu.displayName = "Menu";
export { Menu };
//# sourceMappingURL=Menu.js.map
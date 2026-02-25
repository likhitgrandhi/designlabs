import { createContext, useContext } from "react";
export const MenuContext = createContext({
    submenuLevel: 0,
    selectionType: undefined,
    searchText: "",
    isMatchingTextEnabled: false,
    isStickySubmenu: true,
    menuTriggerRef: { current: null },
});
export const useMenuContext = () => {
    return useContext(MenuContext);
};
export const MenuStateContext = createContext(undefined);
export const useMenuStateContext = () => {
    return useContext(MenuStateContext);
};
export const SubmenuTriggerContext = createContext(undefined);
export const useSubmenuTriggerContext = () => {
    return useContext(SubmenuTriggerContext);
};
//# sourceMappingURL=MenuContext.js.map
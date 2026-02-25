import React, { useContext } from "react";
import { noop } from "../../../Utils/commonHelpers";
const MenuContext = React.createContext({
    selectedItem: {},
    setSelectedItem: noop,
    showSelection: false,
    isActivated: false,
    setIsActivated: noop,
    selectionType: "tick",
});
export const useMenuContext = () => {
    const menuContext = useContext(MenuContext);
    if (menuContext === undefined) {
        throw new Error("useMenuContext must be used within a MenuContext.Provider");
    }
    return menuContext;
};
export default MenuContext;
//# sourceMappingURL=MenuContext.js.map
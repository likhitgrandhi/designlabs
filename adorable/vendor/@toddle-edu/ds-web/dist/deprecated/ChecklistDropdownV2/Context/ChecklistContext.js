import React, { useContext } from "react";
import { noop } from "../../../Utils/commonHelpers";
const ChecklistContext = React.createContext({
    isVisible: false,
    setIsVisible: noop,
    menuSize: "medium",
    setMenuSize: noop,
});
export const useChecklistContext = () => {
    const checklistContext = useContext(ChecklistContext);
    if (checklistContext === undefined) {
        throw new Error("useChecklistContext must be used within a ChecklistContext.Provider");
    }
    return checklistContext;
};
export default ChecklistContext;
//# sourceMappingURL=ChecklistContext.js.map
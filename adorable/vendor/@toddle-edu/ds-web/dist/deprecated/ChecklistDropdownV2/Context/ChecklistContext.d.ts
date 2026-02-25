import React from "react";
export interface ChecklistContextInterface {
    setIsVisible: Function;
    isVisible: boolean;
    menuSize: "small" | "medium" | "large";
    setMenuSize: Function;
}
declare const ChecklistContext: React.Context<ChecklistContextInterface>;
export declare const useChecklistContext: () => ChecklistContextInterface;
export default ChecklistContext;

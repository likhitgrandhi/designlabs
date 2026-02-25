import React from "react";
export interface ChecklistContextInterface {
    setIsVisible: Function;
    isVisible: boolean;
}
declare const ChecklistContext: React.Context<ChecklistContextInterface>;
export declare const useChecklistContext: () => ChecklistContextInterface;
export default ChecklistContext;

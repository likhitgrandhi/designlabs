import React, { Ref } from "react";
export declare type MenuItem = {
    icon?: React.ReactNode;
    label?: string;
    key?: string;
};
export interface MenuContextInterface {
    selectedItem: MenuItem;
    setSelectedItem: Function;
    showSelection?: boolean;
    setShowSelection?: Function;
    isActivated?: boolean;
    setIsActivated?: Function;
    selectionType?: "radio" | "tick";
    setSelectionType?: Function;
    triggerRef?: Ref<HTMLElement>;
}
declare const MenuContext: React.Context<MenuContextInterface>;
export declare const useMenuContext: () => MenuContextInterface;
export default MenuContext;

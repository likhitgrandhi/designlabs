/// <reference types="react" />
import { Menu, Dropdown } from "antd";
import MenuContext from "./context/MenuContext";
export { DropdownMenu, DropdownMenuV2Props, OptionInterfaceV2, } from "./DropdownMenu/DropdownMenu";
export * from "./Dropdown";
export { DropdownMenuItem, DropdownMenuItemProps, } from "./DropdownMenuItem/DropdownMenuItem";
export { DropdownSubMenu, DropdownSubMenuProps, } from "./DropdownSubMenu/DropdownSubMenu";
declare const DropdownMenuDivider: import("react").FC<import("antd/lib/menu").MenuDividerProps>;
export { DropdownMenuDivider };
declare const DropdownMenuItemGroup: typeof import("rc-menu").MenuItemGroup;
export { DropdownMenuItemGroup };
export { Menu as AntdMenu, Dropdown as AntdDropdown };
export { MenuContext };

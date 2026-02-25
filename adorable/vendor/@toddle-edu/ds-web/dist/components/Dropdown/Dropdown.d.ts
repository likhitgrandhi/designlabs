import React from "react";
import { DropDownProps } from "antd";
import { MenuItem } from "./context/MenuContext";
import { PressedKeyType } from "../../Utils/commonTypes";
export interface DropdownPropsV2 extends DropDownProps {
    children: React.ReactElement<any, any>;
    initialSelectedItem?: MenuItem;
    splitButtonShortcut?: PressedKeyType;
}
declare const SplitButtonDropdown: (props: DropdownPropsV2) => JSX.Element;
declare function Dropdown(props: DropdownPropsV2): JSX.Element;
export { Dropdown, SplitButtonDropdown };

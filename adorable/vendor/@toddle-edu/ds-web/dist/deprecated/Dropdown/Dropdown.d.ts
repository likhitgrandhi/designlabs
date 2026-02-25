import React from "react";
import { DropDownProps } from "antd";
import { MenuItem } from "../../components/Dropdown/context/MenuContext";
export interface DropdownProps extends DropDownProps {
    children: React.ReactElement<any, any>;
    initialSelectedItem?: MenuItem;
}
declare function Dropdown(props: DropdownProps): JSX.Element;
export { Dropdown };

/// <reference types="react" />
import type { Node } from "react-stately";
import type { FilterMenuOptionProps } from "../Filters/types";
interface MenuItemProps {
    item: Node<FilterMenuOptionProps>;
    state: any;
}
export declare function MenuItem({ item, state }: MenuItemProps): JSX.Element;
export {};

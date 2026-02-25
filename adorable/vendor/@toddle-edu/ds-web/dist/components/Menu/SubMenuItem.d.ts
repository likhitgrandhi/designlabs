import React, { ReactElement } from "react";
import type { Key } from "react-stately";
import type { FilterMenuOptionProps, FilterMenuProps } from "../Filters/types";
interface SubmenuProps extends Omit<FilterMenuProps, "children"> {
    children: ReactElement | ReactElement[];
    targetKey?: Key;
    isStickySubmenu?: boolean;
    items: FilterMenuOptionProps[];
}
/**
 * Submenu component that renders a filterable submenu with search functionality
 * and select all options. Supports nested menu structure with proper accessibility.
 */
export declare function Submenu(props: SubmenuProps): JSX.Element;
export declare namespace Submenu {
    var getCollectionNode: (props: any) => Generator<{
        element: React.ReactElement<any, string | React.JSXElementConstructor<any>>;
        wrapper: (element: React.ReactElement<any, string | React.JSXElementConstructor<any>>) => JSX.Element;
    }, void, unknown>;
}
export {};

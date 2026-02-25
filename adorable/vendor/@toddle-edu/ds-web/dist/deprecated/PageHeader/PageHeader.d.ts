import React, { MouseEvent, ReactElement } from "react";
import { DropdownMenuProps, DropdownProps } from "../Dropdown";
import { WithDsVersionProp } from "../../Utils/commonTypes";
import { LeftElementPropsv2 } from "../../components/PageHeader";
interface HeaderProps {
    children: React.ReactNode;
    dsVersion?: "1.0" | "2.0";
}
export interface ChildrenProps {
    children: ReactElement;
    width?: string;
    style?: React.CSSProperties;
}
export interface LeftElementProps extends Omit<Omit<ChildrenProps, "children">, "style"> {
    title?: string;
    titleSuffix?: ReactElement;
    subtitle?: string;
    onBackClick?: (event: MouseEvent<HTMLButtonElement>) => void;
    icon?: ReactElement;
    dropdownMenuProps?: DropdownMenuProps & {
        triggerWidth?: string;
    };
    dropdownProps?: DropdownProps;
    testId?: string;
}
export declare const HeaderContext: React.Context<Record<string, string | boolean>>;
export declare const useHeaderContext: () => Record<string, string | boolean>;
export declare const PageHeaderSelector: {
    (props: HeaderProps & WithDsVersionProp): JSX.Element;
    Left: {
        ({ ...rest }: (LeftElementProps | LeftElementPropsv2 | ChildrenProps) & WithDsVersionProp): JSX.Element;
        displayName: string;
    };
    Middle: {
        ({ children }: ChildrenProps): React.ReactElement<any, string | React.JSXElementConstructor<any>>;
        displayName: string;
    };
    Right: {
        ({ children }: Omit<ChildrenProps, "style">): React.ReactElement<any, string | React.JSXElementConstructor<any>>;
        displayName: string;
    };
};
export { PageHeaderSelector as PageHeader };

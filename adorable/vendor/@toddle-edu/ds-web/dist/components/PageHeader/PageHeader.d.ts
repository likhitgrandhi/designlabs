import React, { ReactElement } from "react";
import { LeftElementProps } from "../../deprecated/PageHeader";
interface HeaderProps {
    children: React.ReactNode;
    dsVersion?: "2.0" | "1.0";
}
export interface ChildrenProps {
    children?: ReactElement;
    width?: string;
    style?: React.CSSProperties;
}
export interface LeftElementPropsv2 extends LeftElementProps {
    isCentered?: boolean;
    titleWidth?: string;
}
export declare const LeftV2: {
    ({ isCentered, title, titleSuffix, subtitle, onBackClick, icon, dropdownMenuProps, dropdownProps, testId, titleWidth, children, }: LeftElementPropsv2 & ChildrenProps): JSX.Element;
    displayName: string;
};
export declare const PageHeaderV2: {
    ({ children }: HeaderProps): JSX.Element;
    Left: {
        ({ isCentered, title, titleSuffix, subtitle, onBackClick, icon, dropdownMenuProps, dropdownProps, testId, titleWidth, children, }: LeftElementPropsv2 & ChildrenProps): JSX.Element;
        displayName: string;
    };
    Middle: {
        ({ children }: ChildrenProps): React.ReactElement<any, string | React.JSXElementConstructor<any>> | undefined;
        displayName: string;
    };
    Right: {
        ({ children }: Omit<ChildrenProps, "style">): React.ReactElement<any, string | React.JSXElementConstructor<any>> | undefined;
        displayName: string;
    };
};
export {};

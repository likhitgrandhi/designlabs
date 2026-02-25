import React from "react";
import { ChildrenProps, ModalBodyProps, ModalFooterProps, ModalHeaderChildrenProps, ModalHeaderProps, ModalheaderPropsV2 } from "../../components/Modal";
export declare const ModalContext: React.Context<any>;
export declare const ModalHeaderProvider: (props: ChildrenProps & ModalHeaderChildrenProps) => JSX.Element;
declare const ModalSelector: {
    (props: any): JSX.Element;
    Header: ({ ...rest }: (ModalHeaderProps | ModalheaderPropsV2) & ChildrenProps) => JSX.Element;
    Body: React.ForwardRefExoticComponent<ChildrenProps & ModalBodyProps & React.RefAttributes<HTMLDivElement>>;
    Footer: ({ ...rest }: ChildrenProps & ModalFooterProps) => JSX.Element;
    displayName: string;
};
export { ModalSelector as Modal };

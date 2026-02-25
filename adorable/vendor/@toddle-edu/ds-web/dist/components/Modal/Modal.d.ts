import React from "react";
import { ChildrenProps, ModalBodyProps, ModalFooterProps, ModalProps, ModalheaderPropsV2 } from "./interfaces";
export declare const ModalV2: {
    (props: ModalProps & ChildrenProps): JSX.Element;
    Header: (props: ChildrenProps & ModalheaderPropsV2 & ModalProps) => JSX.Element;
    Body: React.ForwardRefExoticComponent<ModalBodyProps & React.RefAttributes<HTMLDivElement>>;
    Footer: (props: ModalFooterProps & ChildrenProps) => JSX.Element;
};
export declare const ModalHeaderV2: (props: ChildrenProps & ModalheaderPropsV2 & ModalProps) => JSX.Element;
export declare const ModalBodyV2: React.ForwardRefExoticComponent<ModalBodyProps & React.RefAttributes<HTMLDivElement>>;
export declare const ModalFooterV2: (props: ModalFooterProps & ChildrenProps) => JSX.Element;
export default ModalV2;

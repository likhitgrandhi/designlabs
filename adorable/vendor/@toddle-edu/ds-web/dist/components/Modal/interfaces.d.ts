import { WithDsVersionProp } from "Utils/commonTypes";
import React from "react";
import { Props as ReactModalProps } from "react-modal";
export interface ChildrenProps {
    children?: React.ReactNode;
}
export interface ModalProps extends Omit<ReactModalProps, "isOpen" | "contentRef" | "style"> {
    isOpen?: boolean;
    height?: string;
    width?: string;
    hasOverlay?: boolean;
    shouldCloseOnOverlayClick?: boolean;
    onClose?: () => void;
    shouldCloseOnEsc?: boolean;
    contentRef?: React.MutableRefObject<any>;
    zIndex?: number;
    dsVersion?: WithDsVersionProp;
}
export interface ModalHeaderProps {
    isClosable?: boolean;
    title?: string;
    caption?: string;
    subtitle?: string;
    hasSeparator?: boolean;
    style?: React.CSSProperties;
    testId?: string;
}
export interface ModalheaderPropsV2 extends ModalHeaderProps {
    actionElement?: React.ReactElement;
    prefix?: React.ReactElement;
    shouldTruncate?: boolean;
}
export interface ModalHeaderChildrenProps extends ModalProps {
    modalProps: ModalProps;
}
export interface ModalBodyProps {
    isScrollable?: boolean;
    style?: React.CSSProperties;
    testId?: string;
}
export interface ModalFooterProps {
    hasSeparator?: boolean;
    style?: React.CSSProperties;
    testId?: string;
}

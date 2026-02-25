import React from "react";
export declare type DialogVariantType = "delete-dialog" | "confirm-dialog";
export interface DialogPropsV2 {
    isOpen?: boolean;
    onClose: () => void;
    variant?: DialogVariantType;
    isClosable?: boolean;
    title?: string;
    shouldCloseOnOverlayClick?: boolean;
    shouldCloseOnEsc?: boolean;
    subtitle?: string;
    message?: string;
    buttonOneText?: string;
    buttonTwoText?: string;
    onButtonOneClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    onButtonTwoClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    testId?: string;
    actionElement?: React.ReactElement;
    shouldTruncateHeaderContent?: boolean;
}
export declare const DialogV2: ({ isOpen, onClose, variant, isClosable, title, shouldCloseOnOverlayClick, shouldCloseOnEsc, subtitle, message, buttonOneText, buttonTwoText, onButtonOneClick, onButtonTwoClick, testId, actionElement, shouldTruncateHeaderContent, }: DialogPropsV2) => JSX.Element | null;

import React from "react";
export interface DeleteDialogProps {
    isOpen?: boolean;
    onClose: () => void;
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
    lang?: string;
    testId?: string;
    actionElement?: React.ReactElement;
    shouldTruncateHeaderContent?: boolean;
}
export declare const DeleteDialog: (props: DeleteDialogProps) => JSX.Element;

import React from "react";
import { DialogPropsV2 } from "../../components/Dialog/Dialog";
import { WithDsVersionProp } from "../../Utils/commonTypes";
export declare type DialogVariantType = "delete-dialog" | "confirm-dialog";
export interface DialogProps {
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
}
declare const DialogSelector: (props: (DialogProps | DialogPropsV2) & WithDsVersionProp) => JSX.Element;
export { DialogSelector as Dialog };

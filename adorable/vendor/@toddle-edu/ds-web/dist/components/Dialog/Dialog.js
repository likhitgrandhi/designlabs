import React from "react";
import { DeleteDialog } from "./DeleteDialog";
import { ConfirmDialog } from "./ConfirmDialog";
import { getTestId } from "../../Utils/commonHelpers";
export const DialogV2 = ({ isOpen = true, onClose = () => { }, variant = "delete-dialog", isClosable = true, title, shouldCloseOnOverlayClick = true, shouldCloseOnEsc = true, subtitle, message, buttonOneText, buttonTwoText, onButtonOneClick = (event) => { }, onButtonTwoClick = (event) => { }, testId, actionElement, shouldTruncateHeaderContent = false, }) => {
    switch (variant) {
        case "delete-dialog":
            return (React.createElement(DeleteDialog, { isClosable: isClosable, title: title, shouldCloseOnOverlayClick: shouldCloseOnOverlayClick, shouldCloseOnEsc: shouldCloseOnEsc, subtitle: subtitle, message: message, buttonOneText: buttonOneText, buttonTwoText: buttonTwoText, onButtonOneClick: onButtonOneClick, onButtonTwoClick: onButtonTwoClick, onClose: onClose, isOpen: isOpen, testId: getTestId({ testId, appendText: "dialog" }), actionElement: actionElement, shouldTruncateHeaderContent: shouldTruncateHeaderContent }));
        case "confirm-dialog":
            return (React.createElement(ConfirmDialog, { isClosable: isClosable, title: title, shouldCloseOnOverlayClick: shouldCloseOnOverlayClick, shouldCloseOnEsc: shouldCloseOnEsc, subtitle: subtitle, message: message, buttonOneText: buttonOneText, buttonTwoText: buttonTwoText, onButtonOneClick: onButtonOneClick, onButtonTwoClick: onButtonTwoClick, onClose: onClose, isOpen: isOpen, testId: getTestId({ testId, appendText: "dialog" }), actionElement: actionElement, shouldTruncateHeaderContent: shouldTruncateHeaderContent }));
        default:
            return null;
    }
};
//# sourceMappingURL=Dialog.js.map
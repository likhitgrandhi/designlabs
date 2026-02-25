import React from "react";
import { Modal } from "../../Modal";
import { Button } from "../../Button";
import { useTranslation } from "../../../Utils/DSContext";
import { getTestId } from "../../../Utils/commonHelpers";
export const DeleteDialog = (props) => {
    const t = useTranslation(props.lang);
    const { isOpen = true, onClose = () => { }, isClosable = true, title = t("delete_dialog_title"), shouldCloseOnOverlayClick = true, shouldCloseOnEsc = true, subtitle, message = t("confirm_delete_msg"), buttonOneText = t("cancel"), buttonTwoText = t("delete"), onButtonOneClick = (event) => { }, onButtonTwoClick = (event) => { }, testId, } = props;
    return (React.createElement(Modal, { role: "alertdialog", onClose: onClose, height: "max-content", width: "440px", isOpen: isOpen, shouldCloseOnOverlayClick: shouldCloseOnOverlayClick, shouldCloseOnEsc: shouldCloseOnEsc },
        React.createElement(Modal.Header, { isClosable: isClosable, title: title, subtitle: subtitle, testId: testId }),
        React.createElement(Modal.Body, { isScrollable: true },
            React.createElement("div", { className: "min-h-12" }, message)),
        React.createElement(Modal.Footer, null,
            React.createElement("div", { className: "flex justify-end gap-3" },
                React.createElement(Button, { onClick: onButtonOneClick, variant: "outlined-subtle", size: "large", testId: getTestId({ testId, appendText: buttonOneText }) }, buttonOneText),
                React.createElement(Button, { onClick: onButtonTwoClick, variant: "primary", size: "large", testId: getTestId({ testId, appendText: buttonTwoText }) }, buttonTwoText)))));
};
//# sourceMappingURL=DeleteDialog.js.map
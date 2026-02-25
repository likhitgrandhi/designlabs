import React from "react";
import { Modal } from "../../../deprecated/Modal";
import { Button } from "../../../deprecated/Button";
import { useTranslation } from "../../../Utils/DSContext";
import { getTestId } from "../../../Utils/commonHelpers";
import _ from "lodash";
export const ConfirmDialog = (props) => {
    const t = useTranslation(props.lang);
    const { isOpen = true, onClose = () => { }, isClosable = true, title = t("confirm_dialog_title"), shouldCloseOnOverlayClick = true, shouldCloseOnEsc = true, subtitle, message = t("confirm_rename_msg"), buttonOneText = t("cancel"), buttonTwoText = t("create"), onButtonOneClick = (event) => { }, onButtonTwoClick = (event) => { }, testId, actionElement, shouldTruncateHeaderContent = false, } = props;
    const hasValidFooterMethods = _.isFunction(onButtonOneClick) || _.isFunction(onButtonTwoClick);
    return (React.createElement(Modal, { role: "alertdialog", onClose: onClose, height: "max-content", width: "440px", isOpen: isOpen, shouldCloseOnOverlayClick: shouldCloseOnOverlayClick, shouldCloseOnEsc: shouldCloseOnEsc, dsVersion: "2.0" },
        React.createElement(Modal.Header, { isClosable: isClosable, title: title, subtitle: subtitle, testId: testId, actionElement: actionElement, style: {
                paddingBottom: "8px",
                paddingTop: "20px",
                paddingLeft: "20px",
                paddingRight: "20px",
            }, shouldTruncate: shouldTruncateHeaderContent }),
        React.createElement(Modal.Body, { isScrollable: true, style: {
                paddingTop: "0px",
                paddingBottom: "0px",
                paddingLeft: "20px",
                paddingRight: "20px",
            } },
            React.createElement("div", null, message)),
        hasValidFooterMethods && (React.createElement(Modal.Footer, { style: {
                paddingTop: "8px",
                paddingBottom: "20px",
                paddingLeft: "20px",
                paddingRight: "20px",
            } },
            React.createElement("div", { className: "flex justify-end gap-2" },
                onButtonOneClick && (React.createElement(Button, { onClick: onButtonOneClick, variant: "neutral", type: "outlined", size: "medium", dsVersion: "2.0", testId: getTestId({ testId, appendText: buttonOneText }) }, buttonOneText)),
                onButtonTwoClick && (React.createElement(Button, { onClick: onButtonTwoClick, variant: "progressive", size: "medium", dsVersion: "2.0", testId: getTestId({ testId, appendText: buttonTwoText }) }, buttonTwoText)))))));
};
//# sourceMappingURL=ConfirmDialog.js.map
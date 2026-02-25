var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import React from "react";
import { DeleteDialog } from "./DeleteDialog";
import { ConfirmDialog } from "./ConfirmDialog";
import { getTestId } from "../../Utils/commonHelpers";
import { useDSContext } from "../../Utils/DSContext";
import { DialogV2 } from "../../components/Dialog/Dialog";
const Dialog = ({ isOpen = true, onClose = () => { }, variant = "delete-dialog", isClosable = true, title, shouldCloseOnOverlayClick = true, shouldCloseOnEsc = true, subtitle, message, buttonOneText, buttonTwoText, onButtonOneClick = (event) => { }, onButtonTwoClick = (event) => { }, testId, }) => {
    switch (variant) {
        case "delete-dialog":
            return (React.createElement(DeleteDialog, { isClosable: isClosable, title: title, shouldCloseOnOverlayClick: shouldCloseOnOverlayClick, shouldCloseOnEsc: shouldCloseOnEsc, subtitle: subtitle, message: message, buttonOneText: buttonOneText, buttonTwoText: buttonTwoText, onButtonOneClick: onButtonOneClick, onButtonTwoClick: onButtonTwoClick, onClose: onClose, isOpen: isOpen, testId: getTestId({ testId, appendText: "dialog" }) }));
        case "confirm-dialog":
            return (React.createElement(ConfirmDialog, { isClosable: isClosable, title: title, shouldCloseOnOverlayClick: shouldCloseOnOverlayClick, shouldCloseOnEsc: shouldCloseOnEsc, subtitle: subtitle, message: message, buttonOneText: buttonOneText, buttonTwoText: buttonTwoText, onButtonOneClick: onButtonOneClick, onButtonTwoClick: onButtonTwoClick, onClose: onClose, isOpen: isOpen, testId: getTestId({ testId, appendText: "dialog" }) }));
        default:
            return null;
    }
};
const DialogSelector = (props) => {
    var _a;
    const { dsVersion: contextDsVersion } = useDSContext();
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    if (finalDsVersion === "2.0") {
        return React.createElement(DialogV2, Object.assign({}, rest));
    }
    return React.createElement(Dialog, Object.assign({}, rest));
};
export { DialogSelector as Dialog };
//# sourceMappingURL=Dialog.js.map
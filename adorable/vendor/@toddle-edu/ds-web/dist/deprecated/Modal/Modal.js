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
import ReactModal from "react-modal";
import React, { forwardRef } from "react";
import { IconButton } from "../Button";
import { CloseOutlined } from "@toddle-edu/ds-icons";
import { elevations } from "@toddle-edu/ds-theme";
import cx from "classnames";
import { getTestId } from "../../Utils/commonHelpers";
import { useDSContext } from "../../Utils/DSContext";
import { ModalV2, ModalBodyV2, ModalFooterV2, ModalHeaderV2, } from "../../components/Modal";
export const ModalContext = React.createContext(null);
export const ModalHeaderProvider = (props) => {
    const { children, modalProps, dsVersion } = props;
    return (React.createElement(ModalContext.Provider, { value: Object.assign(Object.assign({}, modalProps), { dsVersion }) }, children));
};
const Modal = (props) => {
    const { isOpen = true, hasOverlay = true, height, width, shouldCloseOnEsc = true, shouldCloseOnOverlayClick = true, onClose = () => { }, children, contentRef, zIndex, dsVersion, role = "dialog", } = props;
    const overlayStyles = {
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: hasOverlay ? "rgba(34, 34, 34, 0.75)" : "unset",
        zIndex: zIndex ? zIndex : 1110,
    };
    const contentStyles = {
        margin: "auto",
        border: "none",
        background: "#fff",
        overflow: "auto",
        WebkitOverflowScrolling: "touch",
        outline: "none",
        borderRadius: "12px",
        boxShadow: elevations["elevation-4B"].boxShadow,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: height ? height : "auto",
        width: width ? width : "auto",
        padding: "0px",
        maxHeight: "calc(100vh - 80px)",
        maxWidth: "calc(100vw - 80px)",
    };
    return (React.createElement(ReactModal, { role: role, isOpen: isOpen, ariaHideApp: false, shouldFocusAfterRender: true, shouldCloseOnOverlayClick: shouldCloseOnOverlayClick, shouldCloseOnEsc: shouldCloseOnEsc, onRequestClose: function (e) {
            e.stopPropagation();
            onClose();
        }, style: {
            overlay: overlayStyles,
            content: contentStyles,
        }, contentRef: (ref) => {
            if (contentRef)
                contentRef.current = ref;
        } },
        React.createElement(ModalHeaderProvider, { modalProps: props, dsVersion: dsVersion }, children)));
};
function useModal(componentName) {
    const context = React.useContext(ModalContext);
    if (!context) {
        throw new Error(`${componentName} must be used within a Modal`);
    }
    return context;
}
const ModalHeader = (props) => {
    const { title, caption, subtitle, isClosable = true, hasSeparator, children, style, testId, } = props;
    const { onClose } = useModal("ModalHeader");
    const modalHeaderClasses = cx("flex justify-between pt-6 pr-6 pl-8 pb-4 heading-4 break-words", { "border-b border-borderSubtle": hasSeparator }, ((caption && caption.length !== 0) ||
        (subtitle && (subtitle === null || subtitle === void 0 ? void 0 : subtitle.length) !== 0)) &&
        !children
        ? `items-start`
        : `items-center`);
    return (React.createElement("div", { "data-ds-version": "1.0", className: modalHeaderClasses, style: style }, children !== null && children !== void 0 ? children : (React.createElement("div", null,
        (caption === null || caption === void 0 ? void 0 : caption.length) !== 0 && (React.createElement("div", { className: "text-label-4 text-textSubtle mb-1" }, caption)),
        (title === null || title === void 0 ? void 0 : title.length) !== 0 && title,
        (subtitle === null || subtitle === void 0 ? void 0 : subtitle.length) !== 0 && (React.createElement("div", { className: "text-body-1 text-textSubtle mt-1" }, subtitle)))),
        isClosable && (React.createElement(IconButton, { icon: React.createElement(CloseOutlined, null), "aria-label": "close dialog", size: "medium", variant: "plain", onClick: onClose, testId: getTestId({ testId, appendText: "modal-close" }) }))));
};
const ModalBody = forwardRef((props, ref) => {
    const { isScrollable = false, style, children } = props;
    useModal("ModalBody");
    const modalBodyClasses = cx("text-body-1 flex flex-auto flex-col line-height-24 px-8 py-4 break-words", {
        "overflow-y-auto": isScrollable,
    });
    return (React.createElement("div", { "data-ds-version": "1.0", className: modalBodyClasses, style: style, ref: ref }, children));
});
const ModalFooter = (props) => {
    const { hasSeparator, children, style } = props;
    useModal("ModalFooter");
    const modalFooterClasses = cx("px-8 py-6", {
        "border-t border-borderSubtle": hasSeparator,
    });
    return (React.createElement("div", { "data-ds-version": "1.0", className: modalFooterClasses, style: style }, children));
};
const ModalHeaderSelector = (_a) => {
    var rest = __rest(_a, []);
    const { dsVersion = "1.0" } = useModal("ModalHeaderSelector");
    return dsVersion === "2.0" ? (React.createElement(ModalHeaderV2, Object.assign({}, rest))) : (React.createElement(ModalHeader, Object.assign({}, rest)));
};
const ModalBodySelector = forwardRef((rest, ref) => {
    const { dsVersion = "1.0" } = useModal("ModalBodySelector");
    return dsVersion === "2.0" ? (React.createElement(ModalBodyV2, Object.assign({}, rest, { ref: ref }))) : (React.createElement(ModalBody, Object.assign({}, rest, { ref: ref })));
});
const ModalFooterSelector = (_a) => {
    var rest = __rest(_a, []);
    const { dsVersion = "1.0" } = useModal("ModalFooterSelector");
    return dsVersion === "2.0" ? (React.createElement(ModalFooterV2, Object.assign({}, rest))) : (React.createElement(ModalFooter, Object.assign({}, rest)));
};
const ModalSelector = (props) => {
    var _a;
    const { dsVersion: contextDsVersion } = useDSContext();
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    if (finalDsVersion === "2.0") {
        return React.createElement(ModalV2, Object.assign({}, rest, { dsVersion: "2.0" }));
    }
    return React.createElement(Modal, Object.assign({}, rest, { dsVersion: "1.0" }));
};
ModalBody.displayName = "ModalBody";
ModalBodySelector.displayName = "ModalBody";
ModalSelector.Header = ModalHeaderSelector;
ModalSelector.Body = ModalBodySelector;
ModalSelector.Footer = ModalFooterSelector;
ModalSelector.displayName = "Modal";
export { ModalSelector as Modal };
//# sourceMappingURL=Modal.js.map
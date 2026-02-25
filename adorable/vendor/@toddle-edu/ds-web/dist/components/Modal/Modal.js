import ReactModal from "react-modal";
import React, { forwardRef, useRef } from "react";
import { IconButton } from "../../deprecated/Button";
import { CloseOutlined } from "@toddle-edu/ds-icons";
import { elevations } from "@toddle-edu/ds-theme";
import cx from "classnames";
import { getTestId } from "../../Utils/commonHelpers";
import { ModalContext, ModalHeaderProvider, } from "../../deprecated/Modal/Modal";
import useTooltipVisibilityObserver from "../../hooks/useTooltipVisibilityObserver";
import { Tooltip } from "../../deprecated/Tooltip";
const MODAL_HORIZONTAL_PADDING = 48;
const HORIZONTAL_GAP_FROM_SCREEN = 120;
export const ModalV2 = (props) => {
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
        border: "solid 1px #E6E6E6",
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
export const ModalHeaderV2 = (props) => {
    const { title = "", caption = "", subtitle = "", isClosable = true, hasSeparator, children, style, testId, actionElement, prefix, shouldTruncate = false, } = props;
    const { onClose, width } = useModal("ModalHeader");
    const captionRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const showCaptionTooltip = useTooltipVisibilityObserver({
        elementRef: captionRef,
        dependencies: [caption, shouldTruncate],
    });
    const showTitleTooltip = useTooltipVisibilityObserver({
        elementRef: titleRef,
        dependencies: [title, shouldTruncate],
    });
    const showSubtitleTooltip = useTooltipVisibilityObserver({
        elementRef: subtitleRef,
        dependencies: [subtitle, shouldTruncate],
    });
    const alignmentClass = (caption.length > 0 || subtitle.length > 0) && !children
        ? "items-start"
        : "items-center";
    const modalHeaderClasses = cx("flex justify-between pl-4 pr-2.5 pt-4 pb-2 text-primary text-heading-6 break-words gap-4", {
        "border-b border-secondary mb-2": hasSeparator,
    }, alignmentClass);
    const captionClasses = cx("text-label-s text-secondary mb-1 break-words", {
        truncate: shouldTruncate,
    });
    const titleClasses = cx("text-heading-6 break-words", {
        truncate: shouldTruncate,
    });
    const subtitleClasses = cx("text-body text-secondary break-words", {
        truncate: shouldTruncate,
    });
    const headerContentClasses = cx(shouldTruncate ? "truncate" : undefined, "flex-1");
    const getTooltipStyles = () => {
        let maxWidth = `calc(100vw - ${HORIZONTAL_GAP_FROM_SCREEN}px)`;
        if (width && width !== "auto") {
            maxWidth = `calc(${width} - ${MODAL_HORIZONTAL_PADDING}px)`;
        }
        return {
            maxWidth,
        };
    };
    return (React.createElement("div", { "data-ds-version": "2.0", className: modalHeaderClasses, style: style }, children !== null && children !== void 0 ? children : (React.createElement(React.Fragment, null,
        prefix,
        React.createElement("div", { className: headerContentClasses },
            caption.length > 0 && (React.createElement(Tooltip, { visible: showCaptionTooltip, tooltip: caption, placement: "bottomLeft", overlayInnerStyle: getTooltipStyles(), dsVersion: "2.0" },
                React.createElement("div", { ref: captionRef, className: captionClasses }, caption))),
            title.length > 0 && (React.createElement(Tooltip, { visible: showTitleTooltip, tooltip: title, placement: "bottomLeft", overlayInnerStyle: getTooltipStyles(), dsVersion: "2.0" },
                React.createElement("div", { ref: titleRef, className: titleClasses }, title))),
            subtitle.length > 0 && (React.createElement(Tooltip, { visible: showSubtitleTooltip, tooltip: subtitle, placement: "bottomLeft", overlayInnerStyle: getTooltipStyles(), dsVersion: "2.0" },
                React.createElement("div", { ref: subtitleRef, className: subtitleClasses }, subtitle)))))),
        (!!actionElement || isClosable) && (React.createElement("div", { className: "flex items-center justify-end gap-1" },
            actionElement,
            isClosable && (React.createElement(IconButton, { icon: React.createElement(CloseOutlined, null), "aria-label": "close dialog", dsVersion: "2.0", variant: "neutral", type: "plain", shouldStopPropagation: true, size: "small", onClick: onClose, testId: getTestId({ testId, appendText: "modal-close" }) }))))));
};
export const ModalBodyV2 = forwardRef((props, ref) => {
    const { isScrollable = false, style, children } = props;
    useModal("ModalBody");
    const modalBodyClasses = cx("text-body text-primary flex flex-auto flex-col line-height-24 px-4 pb-4 break-words", {
        "overflow-y-auto": isScrollable,
    });
    return (React.createElement("div", { "data-ds-version": "2.0", className: modalBodyClasses, style: style, ref: ref }, children));
});
export const ModalFooterV2 = (props) => {
    const { hasSeparator, children, style } = props;
    useModal("ModalFooter");
    const modalFooterClasses = cx("pb-4 px-4", {
        "border-t border-secondary pt-4": hasSeparator,
        "pt-2": !hasSeparator,
    });
    return (React.createElement("div", { "data-ds-version": "2.0", className: modalFooterClasses, style: style }, children));
};
ModalBodyV2.displayName = "ModalBodyV2";
ModalV2.Header = ModalHeaderV2;
ModalV2.Body = ModalBodyV2;
ModalV2.Footer = ModalFooterV2;
export default ModalV2;
//# sourceMappingURL=Modal.js.map
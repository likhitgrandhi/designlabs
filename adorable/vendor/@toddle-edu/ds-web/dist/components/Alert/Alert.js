import React, { isValidElement, useCallback, useLayoutEffect, useRef, useState, } from "react";
import cx from "classnames";
import { InformationFilled, TickCircleFilled, WarningCircleFilled, WarningTriangleFilled, CloseOutlined, } from "@toddle-edu/ds-icons";
import { IconButton } from "../../deprecated/Button";
import { Checkbox } from "../../deprecated/Checkbox";
import { getTestId, noop } from "../../Utils/commonHelpers";
const TEXT_LINE_HEIGHT = 20; // px
// retry limit for valid element checks when using requestAnimationFrame
const VALID_ELEMENT_CHECK_RETRY_LIMIT = 5;
const alertTypeIconMapping = {
    info: React.createElement(InformationFilled, { variant: "link" }),
    error: React.createElement(WarningTriangleFilled, { variant: "critical" }),
    warning: React.createElement(WarningCircleFilled, { variant: "warning" }),
    success: React.createElement(TickCircleFilled, { variant: "success" }),
};
const containerClassColorMapping = {
    info: "bg-surface-semantic-info",
    error: "bg-surface-semantic-error",
    warning: "bg-surface-semantic-warning",
    success: "bg-surface-semantic-success",
};
const alertTypeCheckboxColorMapping = {
    info: {
        background: "#008392",
        hover: "#016273",
    },
    error: {
        background: "#d33852",
        hover: "#af273e",
    },
    warning: {
        background: "#c28200",
        hover: "#9F6D00",
    },
    success: {
        background: "#23856d",
        hover: "#1c725d",
    },
};
export const AlertV2 = (props) => {
    const { type = "info", style = {}, variant = "inline", onChange, orientation = "vertical", } = props;
    const spanRef = useRef(null);
    const handleParentClick = () => {
        const spanElement = spanRef && spanRef.current;
        const isValidElement = spanElement instanceof HTMLSpanElement;
        const isValidOnChange = typeof onChange === "function";
        if (!isValidElement || !isValidOnChange)
            return;
        const checkboxElement = spanElement === null || spanElement === void 0 ? void 0 : spanElement.querySelector("input");
        const isCheckboxElementValidHTMLElement = checkboxElement instanceof HTMLInputElement;
        if (!isCheckboxElementValidHTMLElement)
            return;
        checkboxElement === null || checkboxElement === void 0 ? void 0 : checkboxElement.click();
    };
    const variantBaseClass = {
        inline: "p-3 min-h-[58px]",
        toast: "px-4 py-3 min-h-[52px]",
        banner: "px-3 py-1.5",
    };
    const bannerMinHeight = {
        horizontal: "min-h-[48px]",
        vertical: "min-h-[52px]",
    };
    const containerClass = cx("flex", variantBaseClass[variant], variant === "banner" && bannerMinHeight[orientation], {
        "rounded-2": variant !== "banner",
    }, containerClassColorMapping[type]);
    return (React.createElement("div", { className: containerClass, role: "alert", style: style, onClick: handleParentClick, "data-ds-version": "2.0" }, variant === "inline" ? (React.createElement(InlineComponent, Object.assign({}, props, { spanRef: spanRef }))) : (React.createElement(ToastComponent, Object.assign({}, props, { spanRef: spanRef })))));
};
const ToastComponent = (props) => {
    const { type = "info", showIcon = true, title, message, isClosable = false, disabled = false, isChecked = false, onClose = noop, onChange, actionElement, testId, prefixIcon, spanRef, variant = "toast", orientation = "vertical", } = props;
    const [checked, setIsChecked] = useState(isChecked);
    const [isMultilineContent, setIsMultilineContent] = useState(false);
    const titleRef = useRef(null);
    const bodyRef = useRef(null);
    const retryCountRef = useRef(0);
    const isTitleAvailable = title !== "" && title !== undefined;
    const isBodyAvailable = message !== "" && message !== undefined;
    const isTitleOrBodyAvailable = !(isTitleAvailable && isBodyAvailable);
    // NOTE: Maintenance !
    // this function should be put inside a common utility file
    // as this is used in both ToastComponent and InlineComponent
    const observeElements = useCallback(() => {
        const titleElement = titleRef.current;
        const bodyElement = bodyRef.current;
        // If elements are not available, retry in next frame with a limit
        if ((!titleElement && title) || (!bodyElement && message)) {
            retryCountRef.current += 1;
            if (retryCountRef.current > VALID_ELEMENT_CHECK_RETRY_LIMIT) {
                return;
            }
            requestAnimationFrame(observeElements);
            return;
        }
        retryCountRef.current = 0;
        const resizeObserver = new ResizeObserver((entries) => {
            let titleEl = null;
            let bodyEl = null;
            for (const entry of entries) {
                const target = entry.target;
                if (!target)
                    continue;
                const targetName = target.dataset.name;
                if (targetName === "alert-title") {
                    titleEl = target;
                }
                else if (targetName === "alert-message") {
                    bodyEl = target;
                }
            }
            setIsMultilineContent((prev) => {
                if (titleEl && bodyEl) {
                    const titleHeight = titleEl.clientHeight;
                    const bodyHeight = bodyEl.clientHeight;
                    // if both title and body are present, check if body height is greater than line height
                    // if body height is greater than line height that means the body text is wrapping to
                    // the next line and we need to align the prefix to the top same for title text.
                    return bodyHeight > TEXT_LINE_HEIGHT || titleHeight > TEXT_LINE_HEIGHT;
                }
                else if (bodyEl) {
                    const bodyHeight = bodyEl.clientHeight;
                    return bodyHeight > TEXT_LINE_HEIGHT;
                }
                else if (titleEl) {
                    const titleHeight = titleEl.clientHeight;
                    return titleHeight > TEXT_LINE_HEIGHT;
                }
                return prev;
            });
        });
        titleElement && resizeObserver.observe(titleElement);
        bodyElement && resizeObserver.observe(bodyElement);
        return resizeObserver;
    }, [title, message]);
    useLayoutEffect(() => {
        // if ResizeObserver is not supported in the browser then skip it
        // check with the minimum requirement of Toddle's supported browsers
        if (typeof ResizeObserver === "undefined")
            return;
        const resizeObserver = observeElements();
        return () => {
            resizeObserver === null || resizeObserver === void 0 ? void 0 : resizeObserver.disconnect();
            retryCountRef.current = 0;
        };
    }, [title, message, observeElements]);
    const onClick = (e) => {
        setIsChecked(!checked);
        onChange && onChange(e);
    };
    const isActionsAvailable = isValidElement(actionElement);
    const isTitleAndBodyNotAvailable = !isTitleAvailable && !isBodyAvailable;
    const onlyActionElementsAvailable = isActionsAvailable && isTitleAndBodyNotAvailable;
    const isBannerAndHorizontalOrientation = variant === "banner" && orientation === "horizontal";
    const shouldAlignContentVertically = isBannerAndHorizontalOrientation
        ? "flex-row gap-2"
        : "flex-col";
    const alertTitleClass = cx("inline-flex text-primary text-label", isBannerAndHorizontalOrientation && "min-w-[90px]");
    const alertMsgClass = cx("text-primary text-body");
    const shouldAlignContentToTop = isTitleOrBodyAvailable || onlyActionElementsAvailable;
    const alignContent = () => {
        if (isBannerAndHorizontalOrientation && !isMultilineContent) {
            return "items-center";
        }
        if (shouldAlignContentToTop && !isMultilineContent) {
            return "items-center";
        }
        return "items-start";
    };
    const toastContainer = cx("flex w-full gap-2", alignContent());
    const toastMessageBody = cx("grow flex justify-between gap-2", alignContent());
    const actionElementsBody = cx("inline-flex");
    const alertIconWrapperClasses = cx("flex items-center justify-center", isMultilineContent ? "items-start" : "items-center", !isValidElement(prefixIcon) && "w-5 h-5");
    return (React.createElement("div", { className: toastContainer },
        (showIcon || typeof onChange === "function") && (React.createElement("span", { className: alertIconWrapperClasses, ref: spanRef, onClick: (e) => {
                e.stopPropagation();
            } }, typeof onChange === "function" ? (React.createElement(Checkbox, { isChecked: checked, onChange: disabled ? noop : onClick, color: alertTypeCheckboxColorMapping[type], inputClassName: cx(disabled && "cursor-not-allowed"), testId: getTestId({ testId: testId, appendText: "alert" }), dsVersion: "2.0" })) : prefixIcon ? (prefixIcon) : (alertTypeIconMapping[type]))),
        React.createElement("div", { dir: "auto", className: toastMessageBody },
            React.createElement("div", { className: cx("flex flex-1 items-start", shouldAlignContentVertically) },
                title && (React.createElement("span", { className: alertTitleClass, ref: titleRef, "data-name": "alert-title" }, title)),
                message && (React.createElement("div", { className: alertMsgClass, ref: bodyRef, "data-name": "alert-message" }, message))),
            isActionsAvailable && (React.createElement("span", { className: actionElementsBody, onClick: (e) => e.stopPropagation() }, actionElement))),
        isClosable && (React.createElement("span", { className: cx("flex", isMultilineContent ? "items-start" : "items-center") },
            React.createElement(IconButton, { icon: React.createElement(CloseOutlined, { variant: "subtle" }), size: "small", variant: "neutral", type: "plain", onClick: (e) => {
                    onClose(e);
                    e.stopPropagation();
                }, testId: getTestId({
                    testId: testId,
                    appendText: "alert-close",
                }), dsVersion: "2.0" })))));
};
const InlineComponent = (props) => {
    const { type = "info", showIcon = true, title, message, isClosable = false, disabled = false, isChecked = false, onClose = noop, onChange, actionElement, testId, prefixIcon, spanRef, actionElementPosition = "right", } = props;
    const [checked, setIsChecked] = useState(isChecked);
    const [isMultilineContent, setIsMultilineContent] = useState(false);
    const titleRef = useRef(null);
    const bodyRef = useRef(null);
    const retryCountRef = useRef(0);
    const onClick = (e) => {
        setIsChecked(!checked);
        onChange && onChange(e);
    };
    const observeElements = useCallback(() => {
        const titleElement = titleRef.current;
        const bodyElement = bodyRef.current;
        // If elements are not available, retry in next frame with a limit
        if ((!titleElement && title) || (!bodyElement && message)) {
            retryCountRef.current += 1;
            // Prevent infinite loop by limiting retries to VALID_ELEMENT_CHECK_RETRY_LIMIT attempts
            if (retryCountRef.current > VALID_ELEMENT_CHECK_RETRY_LIMIT) {
                return;
            }
            requestAnimationFrame(observeElements);
            return;
        }
        retryCountRef.current = 0;
        const resizeObserver = new ResizeObserver((entries) => {
            let titleEl = null;
            let bodyEl = null;
            for (const entry of entries) {
                const target = entry.target;
                if (!target)
                    continue;
                const targetName = target.dataset.name;
                if (targetName === "alert-title") {
                    titleEl = target;
                }
                else if (targetName === "alert-message") {
                    bodyEl = target;
                }
            }
            setIsMultilineContent((prev) => {
                if (titleEl && bodyEl) {
                    const titleHeight = titleEl.clientHeight;
                    const bodyHeight = bodyEl.clientHeight;
                    // if both title and body are present, check if body height is greater than title height
                    // if body height is greater than title height that means the body text is wrapping to
                    // the next line and we need to align the prefix to the top
                    return bodyHeight > TEXT_LINE_HEIGHT || titleHeight > TEXT_LINE_HEIGHT;
                }
                else if (bodyEl) {
                    const bodyHeight = bodyEl.clientHeight;
                    return bodyHeight > TEXT_LINE_HEIGHT;
                }
                else if (titleEl) {
                    const titleHeight = titleEl.clientHeight;
                    return titleHeight > TEXT_LINE_HEIGHT;
                }
                return prev;
            });
        });
        titleElement && resizeObserver.observe(titleElement);
        bodyElement && resizeObserver.observe(bodyElement);
        return resizeObserver;
    }, [title, message]);
    useLayoutEffect(() => {
        // if ResizeObserver is not supported in the browser then skip it
        // check with the minimum requirement of Toddle's supported browsers
        if (typeof ResizeObserver === "undefined")
            return;
        const resizeObserver = observeElements();
        return () => {
            resizeObserver === null || resizeObserver === void 0 ? void 0 : resizeObserver.disconnect();
        };
    }, [message, title, observeElements]);
    const alertTitleClass = "flex text-primary text-label";
    const alertMsgClass = "text-body text-primary";
    const shouldAlignContentToTop = actionElementPosition === "bottom" ||
        isMultilineContent ||
        (title && message);
    const inlineContainer = cx("inline-flex gap-2 w-full", shouldAlignContentToTop ? "items-start" : "items-center");
    const inlineButtonsCollectionBody = cx("inline-flex gap-2", shouldAlignContentToTop ? "items-start" : "items-center");
    const inlineMessageBody = cx("grow gap-2", isMultilineContent ? "items-start" : "items-center");
    const alertIconWrapperClasses = cx("flex items-center justify-center", !isValidElement(prefixIcon) && "w-5 h-5");
    const getActionElement = (position) => {
        if (!isValidElement(actionElement))
            return null;
        const shouldRenderActionElement = position === actionElementPosition;
        if (!shouldRenderActionElement)
            return null;
        const actionElementWrapperClasses = cx({
            "mt-4": position === "bottom" && (title || message),
        });
        return (React.createElement("div", { className: actionElementWrapperClasses, onClick: (e) => e.stopPropagation() }, actionElement));
    };
    return (React.createElement("div", { className: inlineContainer },
        (showIcon || typeof onChange === "function") && (React.createElement("span", { className: alertIconWrapperClasses, ref: spanRef, onClick: (e) => {
                e.stopPropagation();
            } }, typeof onChange === "function" ? (React.createElement(Checkbox, { isChecked: checked, onChange: disabled ? noop : onClick, color: alertTypeCheckboxColorMapping[type], inputClassName: cx(disabled && "cursor-not-allowed"), testId: getTestId({ testId: testId, appendText: "alert" }), dsVersion: "2.0" })) : prefixIcon ? (prefixIcon) : (alertTypeIconMapping[type]))),
        React.createElement("div", { dir: "auto", className: inlineMessageBody },
            title && (React.createElement("span", { className: alertTitleClass, ref: titleRef, "data-name": "alert-title" }, title)),
            message && (React.createElement("div", { className: alertMsgClass, ref: bodyRef, "data-name": "alert-message" }, message)),
            getActionElement("bottom")),
        (!!actionElement || isClosable) && (React.createElement("span", { className: inlineButtonsCollectionBody },
            getActionElement("right"),
            isClosable && (React.createElement(IconButton, { icon: React.createElement(CloseOutlined, { variant: "subtle" }), size: "small", variant: "neutral", type: "plain", onClick: (e) => {
                    onClose(e);
                    e.stopPropagation();
                }, testId: getTestId({
                    testId: testId,
                    appendText: "alert-close",
                }), dsVersion: "2.0" }))))));
};
//# sourceMappingURL=Alert.js.map
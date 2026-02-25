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
import { ChevronLeftOutlined, ChevronRightOutlined, CloseOutlined, } from "@toddle-edu/ds-icons";
import { IconButton } from "../../deprecated/Button";
import React, { isValidElement, useCallback, useEffect, useLayoutEffect, useRef, useState, } from "react";
import { Popover as ReactTinyPopover, ArrowContainer, } from "@toddle-edu/react-tiny-popover";
import { getTestId } from "../../Utils/commonHelpers";
import _ from "lodash";
import cx from "classnames";
import { parsePaddingArray } from "./utils";
const PositionsMap = {
    top: { position: "top", align: "center" },
    bottom: { position: "bottom", align: "center" },
    left: { position: "left", align: "center" },
    right: { position: "right", align: "center" },
    topLeft: { position: "top", align: "start" },
    topRight: { position: "top", align: "end" },
    bottomLeft: { position: "bottom", align: "start" },
    bottomRight: { position: "bottom", align: "end" },
    leftTop: { position: "left", align: "start" },
    leftBottom: { position: "left", align: "end" },
    rightTop: { position: "right", align: "start" },
    rightBottom: { position: "right", align: "end" },
};
const FOCUSABLE_ELEMENTS = `
  button,
  [href],
  input,
  select,
  textarea,
  [tabindex]:not([tabindex='-1'])
`;
const reorderPosition = (position) => {
    const CounterPositionMap = {
        top: "bottom",
        bottom: "top",
        left: "right",
        right: "left",
    };
    const allPositions = ["top", "bottom", "left", "right"];
    const counterPosition = CounterPositionMap[position];
    const remainingPositions = allPositions.filter((pos) => {
        const isCurrentPosition = pos === position;
        const isCounterPosition = pos === counterPosition;
        return !(isCurrentPosition || isCounterPosition);
    });
    return [position, counterPosition, ...remainingPositions];
};
const PopoverContainer = ({ body, bodyPadding, childRect, isOpen, position, popoverRect, popoverHeader, popoverFooter, showHeader, showHeaderSeparator, showFooterSeparator, yAxisCorrectionValue, xAxisCorrectionValue, updateOffsetCorrectionValue, setFirstAndLastFocusableElements, firstFocusableElementRef, popoverTriggerRef, onClickOutside, shouldAutoFocus = true, shouldStopPropagation = false, maxHeight, minWidth, }) => {
    const popoverContainerRef = useRef(null);
    useEffect(() => {
        var _a, _b, _c;
        if (!isOpen || !popoverContainerRef.current || !shouldAutoFocus)
            return;
        // if a valid focusable element ref is passed as prop,
        // focus will be set on that element when popover opens (we set focus in last condition)
        const hasValidFirstFocusableElementRef = (firstFocusableElementRef === null || firstFocusableElementRef === void 0 ? void 0 : firstFocusableElementRef.current) instanceof HTMLElement;
        // else focus will be set on the first focusable element inside the popover,
        // if present. If no focusable element is present,
        // focus will be set on the popover container
        const focusableElementsNodeList = popoverContainerRef.current.querySelectorAll(FOCUSABLE_ELEMENTS);
        const focusableElementsArray = Array.from(focusableElementsNodeList);
        const enabledFocusableElements = focusableElementsArray.filter((element) => !element.disabled);
        if (enabledFocusableElements.length === 0 &&
            !hasValidFirstFocusableElementRef) {
            (_a = popoverContainerRef.current) === null || _a === void 0 ? void 0 : _a.focus();
            return;
        }
        setFirstAndLastFocusableElements([
            enabledFocusableElements[0],
            enabledFocusableElements[enabledFocusableElements.length - 1],
        ]);
        if (hasValidFirstFocusableElementRef) {
            (_b = firstFocusableElementRef === null || firstFocusableElementRef === void 0 ? void 0 : firstFocusableElementRef.current) === null || _b === void 0 ? void 0 : _b.focus();
            return;
        }
        (_c = enabledFocusableElements[0]) === null || _c === void 0 ? void 0 : _c.focus();
    }, [
        isOpen,
        firstFocusableElementRef,
        setFirstAndLastFocusableElements,
        shouldAutoFocus,
    ]);
    useLayoutEffect(() => {
        var _a;
        if (!isOpen)
            return;
        if (!popoverContainerRef.current)
            return;
        const popoverContainerRect = (_a = popoverContainerRef.current) === null || _a === void 0 ? void 0 : _a.getBoundingClientRect();
        const hasValidChildAndPopoverRect = !!childRect && !!popoverContainerRect;
        if (!hasValidChildAndPopoverRect)
            return;
        updateOffsetCorrectionValue(position, childRect, popoverContainerRect);
    }, [position, childRect, popoverRect]);
    const handleOnClickOutside = useCallback((e) => {
        if (!(popoverTriggerRef === null || popoverTriggerRef === void 0 ? void 0 : popoverTriggerRef.current) || !(popoverContainerRef === null || popoverContainerRef === void 0 ? void 0 : popoverContainerRef.current))
            return;
        const popoverTriggerNode = popoverTriggerRef.current;
        const popoverContainerNode = popoverContainerRef.current;
        const targetNode = e.target;
        if (!isOpen ||
            (popoverTriggerNode === null || popoverTriggerNode === void 0 ? void 0 : popoverTriggerNode.contains(targetNode)) ||
            (popoverContainerNode === null || popoverContainerNode === void 0 ? void 0 : popoverContainerNode.contains(targetNode)))
            return;
        onClickOutside && onClickOutside(e);
    }, [isOpen, popoverTriggerRef, onClickOutside]);
    useEffect(() => {
        document.addEventListener("mousedown", handleOnClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleOnClickOutside);
        };
    }, [handleOnClickOutside]);
    const bodyClasses = cx("overflow-y-auto flex-1 px-4 pb-4", {
        "pt-4": !showHeader,
        "pt-2.5": showHeader && showHeaderSeparator,
    });
    const handlePopoverClick = (e) => {
        if (shouldStopPropagation) {
            e.stopPropagation();
        }
    };
    // Parse the bodyPadding array to get individual padding values
    const paddingValues = Array.isArray(bodyPadding)
        ? parsePaddingArray(bodyPadding)
        : undefined;
    const marginCorrectionStyle = {
        marginTop: `${yAxisCorrectionValue}px`,
        marginBottom: `${-yAxisCorrectionValue}px`,
        marginLeft: `${xAxisCorrectionValue}px`,
        marginRight: `${-xAxisCorrectionValue}px`,
    };
    return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    React.createElement("div", { "data-ds-version": "2.0", className: "rounded-3 max-w-[480px] max-h-[540px] flex flex-col bg-surface-primary-enabled", ref: popoverContainerRef, tabIndex: -1, onClick: handlePopoverClick, style: Object.assign({ maxHeight: maxHeight, minWidth: minWidth }, marginCorrectionStyle) },
        showHeader && popoverHeader,
        showHeaderSeparator && (React.createElement("div", { className: "h-0.25 border-0.5 border-secondary" })),
        body && (React.createElement("div", { className: bodyClasses, style: paddingValues }, body)),
        showFooterSeparator && (React.createElement("div", { className: "h-0.25 border-0.5 border-secondary" })),
        popoverFooter));
};
export const Popover = (props) => {
    const { isOpen, title = "", subText = "", reposition = true, placement = "bottom", body, bodyPadding, shouldCloseOnEsc = true, isClosable = true, onCloseButtonClick = () => { }, currentStep, totalSteps, onStepperButtonClick, onClickOutside, footer, headerButtons, showHeaderSeparator = false, showFooterSeparator = false, testId, firstFocusableElementRef, shouldAutoFocus = true, shouldStopPropagation = false, maxHeight, minWidth = "280px" } = props, rest = __rest(props, ["isOpen", "title", "subText", "reposition", "placement", "body", "bodyPadding", "shouldCloseOnEsc", "isClosable", "onCloseButtonClick", "currentStep", "totalSteps", "onStepperButtonClick", "onClickOutside", "footer", "headerButtons", "showHeaderSeparator", "showFooterSeparator", "testId", "firstFocusableElementRef", "shouldAutoFocus", "shouldStopPropagation", "maxHeight", "minWidth"]);
    const childRectRef = useRef(null);
    const renderedPositionRef = useRef("bottom");
    const popoverTriggerRef = useRef(null);
    const [yAxisCorrectionValue, setYAxisCorrectionValue] = useState(0);
    const [xAxisCorrectionValue, setXAxisCorrectionValue] = useState(0);
    const [firstAndLastFocusableElements, setFirstAndLastFocusableElements] = useState([]);
    const showStepper = _.every([currentStep, totalSteps, onStepperButtonClick], (value) => value !== undefined && value !== null);
    const showHeader = title.length > 0 ||
        subText.length > 0 ||
        isValidElement(headerButtons) ||
        isClosable;
    const getCurrentStepToBeDisplayed = () => {
        if (currentStep === 0) {
            return 1;
        }
        if (!currentStep || !totalSteps) {
            return null;
        }
        if (currentStep < 1) {
            return 1;
        }
        return currentStep > totalSteps ? totalSteps : currentStep;
    };
    const handleStepperBtnClick = (stepperButton) => {
        if (!onStepperButtonClick)
            return;
        onStepperButtonClick(stepperButton);
    };
    const handleClosePopover = useCallback(() => {
        var _a;
        onCloseButtonClick();
        (_a = popoverTriggerRef.current) === null || _a === void 0 ? void 0 : _a.focus();
    }, [onCloseButtonClick]);
    function updateOffsetCorrectionValue(position, childRect, popoverRect) {
        setYAxisCorrectionValue((prevY) => {
            if (position !== "left" && position !== "right")
                return 0;
            if (!popoverRect)
                return prevY;
            const { top: childTop, bottom: childBottom } = childRect;
            const { top: popoverTop, bottom: popoverBottom } = popoverRect;
            if (childTop < popoverTop && popoverTop < childBottom) {
                return -16;
            }
            if (childTop < popoverBottom && popoverBottom < childBottom) {
                return 16;
            }
            return prevY;
        });
        setXAxisCorrectionValue((prevX) => {
            if (position !== "top" && position !== "bottom")
                return 0;
            if (!popoverRect)
                return prevX;
            const { left: childLeft, right: childRight } = childRect;
            const { left: popoverLeft, right: popoverRight } = popoverRect;
            if (childLeft < popoverLeft && popoverLeft < childRight)
                return -16;
            if (childLeft < popoverRight && popoverRight < childRight)
                return 16;
            return prevX;
        });
    }
    const hasTitle = title.length > 0;
    const hasSubText = subText.length > 0;
    const getHeaderPaddingBottom = () => {
        if (!isValidElement(body))
            return "pb-4";
        if (showHeaderSeparator)
            return "pb-2";
        return "pb-2.5";
    };
    const headerContainerClass = cx("flex justify-between gap-4 px-4 pt-4", getHeaderPaddingBottom(), {
        "items-center": !hasSubText || !hasTitle,
    });
    const popoverHeader = (React.createElement("div", { className: headerContainerClass },
        React.createElement("div", null,
            hasTitle && React.createElement("h1", { className: "text-heading-6 text-primary" }, title),
            hasSubText && (React.createElement("span", { className: "text-body text-secondary" }, subText))),
        React.createElement("div", { className: "flex gap-1" },
            headerButtons,
            isClosable && (React.createElement(IconButton, { dsVersion: "2.0", variant: "neutral", "aria-label": "Close pop-up", type: "plain", onClick: handleClosePopover, icon: React.createElement(CloseOutlined, null), size: "small", testId: getTestId({ testId, appendText: "close" }) })))));
    const popoverFooterClasses = cx("flex items-center gap-2 px-4 pb-4", {
        "justify-between": showStepper,
        "justify-end": !showStepper,
        "pt-2.5": showFooterSeparator,
    });
    const popoverFooter = React.isValidElement(footer) && (React.createElement("div", { className: popoverFooterClasses },
        showStepper && (React.createElement("div", { className: "flex items-center gap-1" },
            React.createElement(IconButton, { icon: React.createElement(ChevronLeftOutlined, null), "aria-label": "Previous Step", variant: "plain", size: "small", testId: getTestId({ testId, appendText: "stepper-previous" }), disabled: currentStep !== undefined && currentStep <= 1, onClick: () => handleStepperBtnClick("left") }),
            React.createElement("span", { className: "whitespace-nowrap text-label-s text-primary" },
                getCurrentStepToBeDisplayed(),
                " of ",
                totalSteps),
            React.createElement(IconButton, { icon: React.createElement(ChevronRightOutlined, null), "aria-label": "Next Step", variant: "plain", size: "small", testId: getTestId({ testId, appendText: "stepper-next" }), disabled: currentStep === totalSteps, onClick: () => handleStepperBtnClick("right") }))),
        footer));
    const handleKeyDown = useCallback((event) => {
        if (!isOpen)
            return;
        if (event.key === "Escape" && shouldCloseOnEsc) {
            handleClosePopover();
            return;
        }
        // restrict any other key press except tab
        if (event.key !== "Tab") {
            return;
        }
        // if no focusable element is present in the popover, prevent moving focus outside the popover
        if (firstAndLastFocusableElements.length === 0) {
            event.preventDefault();
            return;
        }
        const [firstFocusableElement, lastFocusableElement] = firstAndLastFocusableElements;
        const activeElement = document.activeElement;
        const isShiftPressed = event.shiftKey;
        const isFirstElementActive = activeElement === firstFocusableElement;
        const isLastElementActive = activeElement === lastFocusableElement;
        // set focus on the first/last element based on the shift key press
        const shouldTrapFocus = (isShiftPressed && isFirstElementActive) ||
            (!isShiftPressed && isLastElementActive);
        if (!shouldTrapFocus)
            return;
        // if the popover is open and the last focusable element is focused, pressing tab should focus the first focusable element, vice-versa
        const elementToFocus = isShiftPressed
            ? lastFocusableElement
            : firstFocusableElement;
        elementToFocus.focus();
        event.preventDefault();
    }, [
        isOpen,
        shouldCloseOnEsc,
        firstAndLastFocusableElements,
        handleClosePopover,
    ]);
    useEffect(() => {
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [handleKeyDown]);
    return (React.createElement(ReactTinyPopover, Object.assign({ ref: popoverTriggerRef }, rest, { onClickOutside: onClickOutside, content: ({ position, childRect, popoverRect }) => {
            childRectRef.current = childRect;
            if (position) {
                renderedPositionRef.current = position;
            }
            return (React.createElement(ArrowContainer, { position: position || "bottom", childRect: childRect, popoverRect: popoverRect, arrowColor: "var(--surface-primary-enabled)", arrowStyle: {
                    zIndex: 1180,
                }, arrowSize: 10, style: {
                    filter: `
                drop-shadow(1px 0px 0px var(--border-secondary)) 
                drop-shadow(-1px 0px 0px var(--border-secondary)) 
                drop-shadow(0px 1px 0px var(--border-secondary)) 
                drop-shadow(0px -1px 0px var(--border-secondary))
                drop-shadow(0px 8px 16px rgba(0, 0, 0, 0.1))
              `,
                    // last drop-shadow is to match the --elevation-3-bottom shadow
                    // use this to fix the white-haze issue when using popover in
                    // dark background
                } },
                React.createElement(PopoverContainer, { childRect: childRect, position: position || "bottom", popoverRect: popoverRect, firstFocusableElementRef: firstFocusableElementRef, isOpen: isOpen, updateOffsetCorrectionValue: updateOffsetCorrectionValue, yAxisCorrectionValue: yAxisCorrectionValue, xAxisCorrectionValue: xAxisCorrectionValue, showHeader: showHeader, popoverHeader: popoverHeader, showHeaderSeparator: showHeaderSeparator, showFooterSeparator: showFooterSeparator, body: body, bodyPadding: bodyPadding, popoverFooter: popoverFooter, onClickOutside: onClickOutside, popoverTriggerRef: popoverTriggerRef, setFirstAndLastFocusableElements: setFirstAndLastFocusableElements, shouldAutoFocus: shouldAutoFocus, shouldStopPropagation: shouldStopPropagation, maxHeight: maxHeight, minWidth: minWidth })));
        }, isOpen: isOpen, reposition: reposition, positions: reorderPosition(PositionsMap[placement].position), align: PositionsMap[placement].align })));
};
//# sourceMappingURL=Popover.js.map
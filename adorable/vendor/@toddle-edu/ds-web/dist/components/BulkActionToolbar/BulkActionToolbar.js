import React, { useCallback, useEffect, useLayoutEffect, useRef, useState, } from "react";
import { CloseOutlined, DotsVerticalOutlined } from "@toddle-edu/ds-icons";
import { Dropdown, DropdownMenu } from "../Dropdown";
import { IconButton } from "../../deprecated/Button";
import { ToolbarButton } from "./ToolbarButton";
import cx from "classnames";
import { getTestId } from "../../Utils/commonHelpers";
const TOOLBAR_MAX_WIDTH = 800;
const MIN_GAP_BETWEEN_SCREEN_AND_LAST_ICON = 100;
export const BulkActionToolbar = (props) => {
    const { showSelectedText = true, selectedItems, totalItems, style = {}, onClose = () => { }, options, wrapperRef, onClick = () => { }, testId, maxWidth: maxToolbarWidth = TOOLBAR_MAX_WIDTH, "aria-label": ariaLabel = "Bulk action for table", } = props;
    const MAX_OPTIONS_TO_DISPLAY = showSelectedText ? 7 : 8;
    const [optionsToBeVisible, setOptionsToBeVisible] = useState(() => {
        return options.slice(0, MAX_OPTIONS_TO_DISPLAY);
    });
    useEffect(() => {
        setOptionsToBeVisible(() => {
            return options.slice(0, MAX_OPTIONS_TO_DISPLAY);
        });
    }, [options]);
    const toolbarWrapperRef = useRef(null);
    const toolbarOptionsXCoordinatesRef = useRef([]);
    const toolbarOptionsRef = useRef(null);
    // Return true if the last visible option on the toolbar is a custom component passed to the `children` prop
    const isCustomChildReached = useCallback((wrapperWidth) => {
        return options.some((option, index) => {
            if (!option.children)
                return false;
            return (toolbarOptionsXCoordinatesRef.current[index] >=
                wrapperWidth - MIN_GAP_BETWEEN_SCREEN_AND_LAST_ICON);
        });
    }, [options]);
    // updates the `optionsToBeVisible` state to contain only those options that can be contained inside toolbar without letting overflow out of the window.
    const updateDisplayOptionsOnWindowResize = useCallback(() => {
        const selectedOption = [];
        let wrapperWidth = window.innerWidth;
        if (wrapperRef && wrapperRef.current) {
            wrapperWidth = wrapperRef.current.clientWidth;
        }
        if (isCustomChildReached(wrapperWidth)) {
            return;
        }
        const displayOptionsCount = toolbarOptionsXCoordinatesRef.current.filter((xEndPoint) => xEndPoint <= wrapperWidth - MIN_GAP_BETWEEN_SCREEN_AND_LAST_ICON).length;
        for (let idx = 0; idx < displayOptionsCount; idx++) {
            if (idx > MAX_OPTIONS_TO_DISPLAY - 1 || idx >= options.length)
                break;
            selectedOption.push(Object.assign({}, options[idx]));
        }
        setOptionsToBeVisible(selectedOption);
    }, [isCustomChildReached, options, wrapperRef, MAX_OPTIONS_TO_DISPLAY]);
    // if width of toolbar is greater than maxToolbarWidth, it will hide the label of the options and check again if the width is still greater than maxToolbarWidth
    const updateDisplayOptions = useCallback(() => {
        var _a, _b, _c, _d;
        const toolbarBoundingRect = (_a = toolbarWrapperRef.current) === null || _a === void 0 ? void 0 : _a.getBoundingClientRect();
        const toolbarWidth = (_b = toolbarBoundingRect === null || toolbarBoundingRect === void 0 ? void 0 : toolbarBoundingRect.width) !== null && _b !== void 0 ? _b : 0;
        if (toolbarWidth <= maxToolbarWidth)
            return;
        const modifiedOptions = [...optionsToBeVisible];
        const visibleOptionsCount = 7;
        const lastVisbileIndex = modifiedOptions.length > visibleOptionsCount
            ? MAX_OPTIONS_TO_DISPLAY
            : modifiedOptions.length;
        for (let idx = lastVisbileIndex - 1; idx >= 0; idx--) {
            if (modifiedOptions[idx].showLabel !== false) {
                modifiedOptions[idx].showLabel = false;
                break;
            }
        }
        setOptionsToBeVisible(modifiedOptions);
        const updatedToolbarBoundingRect = (_c = toolbarWrapperRef.current) === null || _c === void 0 ? void 0 : _c.getBoundingClientRect();
        const newToolbarWidth = (_d = updatedToolbarBoundingRect === null || updatedToolbarBoundingRect === void 0 ? void 0 : updatedToolbarBoundingRect.width) !== null && _d !== void 0 ? _d : 0;
        if (newToolbarWidth > maxToolbarWidth) {
            requestAnimationFrame(updateDisplayOptions);
        }
    }, [optionsToBeVisible, MAX_OPTIONS_TO_DISPLAY, maxToolbarWidth]);
    useLayoutEffect(() => {
        updateDisplayOptions();
    }, [options, optionsToBeVisible, updateDisplayOptions, maxToolbarWidth]);
    // It takes the x values of the options and stores them in an toolbarOptionsXCoordinatesRef Array
    useLayoutEffect(() => {
        var _a;
        const optionElements = toolbarOptionsRef.current && [
            ...toolbarOptionsRef.current.children,
        ];
        let firstX = 0;
        const clientRectsEndPoint = (_a = optionElements === null || optionElements === void 0 ? void 0 : optionElements.map((option, idx) => {
            const rect = option.getBoundingClientRect();
            const { x, width } = rect;
            if (idx === 0) {
                firstX = x;
            }
            return x + width - firstX + MIN_GAP_BETWEEN_SCREEN_AND_LAST_ICON;
        })) !== null && _a !== void 0 ? _a : [];
        if ((toolbarOptionsXCoordinatesRef === null || toolbarOptionsXCoordinatesRef === void 0 ? void 0 : toolbarOptionsXCoordinatesRef.current.length) === 0)
            toolbarOptionsXCoordinatesRef.current = clientRectsEndPoint;
    }, [options, optionsToBeVisible]);
    useEffect(() => {
        window.addEventListener("resize", updateDisplayOptionsOnWindowResize);
        return () => {
            window.removeEventListener("resize", updateDisplayOptionsOnWindowResize);
        };
    }, [updateDisplayOptionsOnWindowResize]);
    // Retrieves the dropdown options that are not visible and do not have children.
    const getDropdownOptions = () => {
        return options
            .slice(optionsToBeVisible.length)
            .filter((option) => !option.children);
    };
    const toolbarWrapperClasses = cx("absolute bottom-0 left-1/2 whitespace-nowrap ", "flex justify-center items-center", "bg-surface-primary-enabled shadow-3-bottom", "p-2 rounded-2 border-1 border-secondary");
    const optionsClasses = cx("flex gap-2 mr-2", showSelectedText && "ml-2");
    const hasExtraOptions = options.length !== optionsToBeVisible.length;
    return (React.createElement("div", { ref: toolbarWrapperRef, style: Object.assign({ transform: "translateX(-50%)", zIndex: 1100 }, style), className: toolbarWrapperClasses, "data-ds-version": "2.0", "aria-label": ariaLabel, role: "toolbar" },
        showSelectedText && (React.createElement(SplitCloseButton, { totalItems: totalItems, selectedItems: selectedItems, onClose: onClose })),
        React.createElement("div", { ref: toolbarOptionsRef, className: optionsClasses }, optionsToBeVisible.map((option) => (React.createElement(ToolbarButton, Object.assign({}, option, { key: option.key, testId: testId, onClick: onClick, optionKey: option.key }))))),
        hasExtraOptions && (React.createElement(Dropdown, { align: { offset: [0, 16] }, overlay: React.createElement(DropdownMenu, { onClick: (e) => onClick(e.key), options: getDropdownOptions() }) },
            React.createElement(IconButton, { dsVersion: "2.0", icon: React.createElement(DotsVerticalOutlined, null), size: "medium", type: "plain", variant: "neutral", "aria-label": "More options", "data-test-id": getTestId({
                    testId: testId,
                    appendText: `toolbar-extra-options`,
                }) })))));
};
export const ToolbarSeparator = () => {
    const SeparatorClasses = cx("h-9 border-r-1 border-secondary");
    return React.createElement("div", { className: SeparatorClasses });
};
const SplitCloseButton = ({ totalItems, selectedItems, onClose, testId, }) => {
    const selectionCountButtonClasses = cx("flex justify-center items-center ", "text-primary text-label bg-surface-primary-enabled", "border-secondary border-1 mr-3 h-9 pl-3 gap-1.5 rounded-1.5 ");
    const spliterWrapperClasses = cx("flex group/btn items-center h-full rounded-r-1 hover:cursor-pointer hover:bg-surface-primary-hover");
    const spliterClasses = cx("border-r-1 border-secondary h-5 mr-1.5");
    const buttonText = `${selectedItems} of ${totalItems} selected`;
    return (React.createElement("div", { className: "flex" },
        React.createElement("div", { className: selectionCountButtonClasses, "aria-label": buttonText },
            React.createElement("div", { className: "py-2" }, buttonText),
            React.createElement("div", { className: spliterWrapperClasses },
                React.createElement("span", { className: spliterClasses }),
                React.createElement(CloseOutlined, { "data-test-id": getTestId({
                        testId: testId,
                        appendText: `toolbar-close-button`,
                    }), "aria-hidden": false, "aria-label": "Close toolbar", "aria-roledescription": "Button", className: "h-full mr-2 icon-primary group-hover/btn:icon-hover", onClick: onClose }))),
        React.createElement(ToolbarSeparator, null)));
};
//# sourceMappingURL=BulkActionToolbar.js.map
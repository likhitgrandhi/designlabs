import React, { cloneElement, forwardRef, isValidElement, useEffect, useMemo, useRef, } from "react";
import { Divider } from "../Divider";
import cx from "classnames";
import { Tooltip } from "../../deprecated/Tooltip";
import { ChevronRightOutlined, ClockRecentsOutlined, CloseOutlined, TickLargeOutlined, } from "@toddle-edu/ds-icons";
import { getTestId } from "../../Utils/commonHelpers";
import { uniqueId } from "lodash";
export const Menu = forwardRef((props, forwardedRef) => {
    const { isMenuOpen, menuOptions = [], onOptionClick, focusedIndex, setFocusedIndex, setMouseUsage, position = "bottom", isTextContentEmpty, isSubMenu = false, parentKey, onSuffixClick, menuStyle, testId, showSelection = false, selectedOption, } = props;
    const menuOptionContainerClass = "px-3 py-2 flex items-center group cursor-pointer text-body-2 line-height-20 justify-between";
    const menuRef = useRef(null);
    const uniqueKey = useMemo(() => uniqueId("aipromptbox-menu-"), []);
    function parseOptionText(text) {
        const parts = text === null || text === void 0 ? void 0 : text.split(/(<b>.*?<\/b>)/g);
        return (React.createElement("span", null, parts === null || parts === void 0 ? void 0 : parts.map((part) => {
            if (part.startsWith("<b>") && part.endsWith("</b>")) {
                let extractedText = part.replace(/<\/?b>/g, "");
                return React.createElement("span", { className: "text-label-3" }, extractedText);
            }
            else {
                return part;
            }
        })));
    }
    useEffect(() => {
        var _a;
        const selectedOptionElement = (_a = menuRef.current) === null || _a === void 0 ? void 0 : _a.querySelector(`#selected-option`);
        if (selectedOptionElement) {
            selectedOptionElement.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
            });
        }
    }, [selectedOption]);
    function checkTooltipVisibility() {
        const content = document.querySelector(`.${uniqueKey}`);
        if (content && content.scrollWidth > content.clientWidth)
            return true;
        else
            return false;
    }
    return isMenuOpen && menuOptions.length > 0 ? (React.createElement("div", { className: cx("overflow-y-auto bg-surfaceWhite", {
            "rounded-t-2 py-1.5": position === "top",
            "rounded-b-2 my-1.5": position === "bottom" || isSubMenu,
        }, (isTextContentEmpty || isSubMenu) && position !== "top"
            ? "max-h-55"
            : "max-h-34"), style: menuStyle, id: "ai-prompt-box-menu", ref: menuRef }, menuOptions.map((option, index) => {
        var _a, _b, _c;
        const optionActionData = {
            key: option.key,
            options: option.options,
            label: option.label,
            parentKey: parentKey,
            type: option.type,
            default: option.default,
        };
        const isPrefixIconPresent = option.icon || option.type === "recent";
        const isSuffixIconPresent = option.suffix || option.type === "recent";
        return (option === null || option === void 0 ? void 0 : option.isDivider) ? (React.createElement(Divider, { key: option.key + index })) : (React.createElement(Tooltip, { visible: (option === null || option === void 0 ? void 0 : option.disabled) === true, tooltip: option === null || option === void 0 ? void 0 : option.disabledTooltip, placement: "left", overlayInnerStyle: { maxWidth: "320px" } },
            React.createElement("div", { key: option.key, className: cx(menuOptionContainerClass, {
                    "bg-surfaceHover text-textDefault": focusedIndex === index && !option.disabled,
                }, option.disabled
                    ? "text-textDisabled cursor-not-allowed"
                    : "text-textSubtle"), onMouseMove: () => {
                    if (!option.options)
                        setMouseUsage(true);
                    if (option.isDivider || option.disabled)
                        return;
                    setFocusedIndex(index);
                }, onClick: () => {
                    !option.isDivider && !option.disabled
                        ? onOptionClick(optionActionData) && setFocusedIndex(index)
                        : null;
                }, ref: focusedIndex === index ? forwardedRef : null, "data-test-id": getTestId({
                    testId: testId,
                    appendText: `menu-item-${option.key}`,
                }), id: showSelection &&
                    option.label === (selectedOption === null || selectedOption === void 0 ? void 0 : selectedOption.default) &&
                    `selected-option` },
                React.createElement("div", { className: "flex items-center truncate" },
                    isPrefixIconPresent && (React.createElement("div", { className: "flex mr-2" }, cloneElement(option.type === "recent" ? (React.createElement(ClockRecentsOutlined, null)) : option.icon, {
                        className: focusedIndex === index ? "!text-iconHover" : "",
                        variant: "subtle",
                        size: "xxx-small",
                        disabled: option.disabled,
                    }))),
                    parseOptionText(option.label),
                    " ",
                    ((_a = option.default) === null || _a === void 0 ? void 0 : _a.length) && (React.createElement(Tooltip, { tooltip: option.default, visible: checkTooltipVisibility() },
                        React.createElement("span", { className: `truncate ${uniqueKey}` },
                            ":",
                            " ",
                            React.createElement("span", { className: "text-label-3 " }, option.default))))),
                isSuffixIconPresent && (React.createElement("div", { className: cx("flex mr-2", {
                        "invisible group-hover:visible": option.type === "recent",
                        "!cursor-pointer": option.disabled,
                    }), onClick: (e) => {
                        e.stopPropagation(); // Prevents event from bubbling up
                        // delete the options, because we don't want to pass it to the frontend
                        delete optionActionData.options;
                        onSuffixClick(optionActionData);
                    }, "data-test-id": getTestId({
                        testId: testId,
                        appendText: `menu-item-${option.key}-suffix-icon`,
                    }) }, (isValidElement(option.suffix) ||
                    option.type === "recent") &&
                    cloneElement(option.type === "recent" ? (React.createElement(CloseOutlined, null)) : option.suffix, {
                        className: cx((_c = (_b = option.suffix) === null || _b === void 0 ? void 0 : _b.props) === null || _c === void 0 ? void 0 : _c.className),
                        size: "xxx-small",
                    }))),
                option.options ? (React.createElement("span", null,
                    React.createElement(ChevronRightOutlined, { className: "flex mr-2" }))) : (
                // checking if we need to show tick for the current option
                showSelection &&
                    option.label === (selectedOption === null || selectedOption === void 0 ? void 0 : selectedOption.default) && (React.createElement("span", null,
                    React.createElement(TickLargeOutlined, { className: "flex mr-2" })))))));
    }))) : null;
});
//# sourceMappingURL=Menu.js.map
import React, { useRef, useState, useEffect, useMemo } from "react";
import cx from "classnames";
import { Checkbox } from "../../deprecated/Checkbox";
import { RadioButton } from "../../deprecated/RadioButton";
import { IconButton } from "../../deprecated/Button";
import { Dropdown, DropdownMenu, } from "../../deprecated/Dropdown";
import { TextAreaInput } from "../../deprecated/TextAreaInput";
import { getTestId, noop } from "../../Utils/commonHelpers";
import { Tooltip } from "../../deprecated/Tooltip";
import { DotsVerticalOutlined } from "@toddle-edu/ds-icons";
import _ from "lodash";
export const CardSelectionV2 = (props) => {
    var _a, _b;
    const { value, showSelection = true, type = "checkbox", mode = "view", disabled = false, title = "", subtitle = "", shouldTruncate = false, prefixIcon, suffixIcon, image, selectedValues = [], onCardSelectionClick = noop, onCardSelectionTitleInputBlur = noop, containerStyle = {}, testId = "", dropdownOptions = [], onDropdownItemClick = noop, style = {}, suffixElement, radioGroupName, } = props;
    const [isCardSelected, setIsCardSelected] = useState(false);
    const [titleValue, setTitleValue] = useState(title);
    const [showTitleTooltip, setShowTitleTooltip] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [showSubtitleTooltip, setShowSubtitleTooltip] = useState(false);
    const [isSubtitleOverflowing, setIsSubtitleOverflowing] = useState(false);
    const textAreaRef = useRef(null);
    const cardTitleRef = useRef(null);
    const cardSubtitleRef = useRef(null);
    useEffect(() => {
        var _a;
        if (mode === "edit" && textAreaRef.current) {
            // to put the cursor at the end of the textArea
            const textAreaElement = textAreaRef.current;
            textAreaElement.focus();
            const textAreaValueLength = (_a = textAreaElement.value) === null || _a === void 0 ? void 0 : _a.length;
            textAreaElement.setSelectionRange(textAreaValueLength, textAreaValueLength);
        }
    }, [mode]);
    useEffect(() => {
        setTitleValue(title);
    }, [title]);
    useEffect(() => {
        //to be replaced by tooltip visibility observer hook : useTooltipVisibilityObserver
        if (cardTitleRef.current !== null) {
            // title tooltip visibility
            const { clientHeight, clientWidth, scrollHeight, scrollWidth } = cardTitleRef.current;
            const titleTooltipVisibility = shouldTruncate &&
                (clientHeight < scrollHeight || clientWidth < scrollWidth);
            setShowTitleTooltip(titleTooltipVisibility);
        }
        if (cardSubtitleRef.current !== null) {
            const { clientHeight, clientWidth, scrollHeight, scrollWidth } = cardSubtitleRef.current;
            const subtitleTooltipVisibility = shouldTruncate &&
                (clientHeight < scrollHeight || clientWidth < scrollWidth);
            // subtitle tooltip visibility
            setShowSubtitleTooltip(subtitleTooltipVisibility);
            const lineHeight = parseFloat(window.getComputedStyle(cardSubtitleRef.current).lineHeight);
            const actualHeight = cardSubtitleRef.current.offsetHeight;
            const subtitleOverflow = actualHeight > lineHeight;
            setIsSubtitleOverflowing(subtitleOverflow);
        }
    }, [shouldTruncate, subtitle, title]);
    useEffect(() => {
        const _isCardSelected = selectedValues.some((selectedValue) => selectedValue == value);
        setIsCardSelected(_isCardSelected);
    }, [selectedValues, value]);
    const containerClasses = cx("rounded-2 border flex flex-col w-full bg-surface-primary-enabled card-selection-focus-ring ds-card-selection-container-v2", {
        "border-selected": isCardSelected && !disabled,
        "border-secondary hover:border-hover": !isCardSelected && !disabled,
        "border-secondary  opacity-60": disabled,
    }, disabled ? "cursor-not-allowed" : "cursor-pointer");
    const getContainerAlignment = () => {
        if (dropdownOptions.length > 0)
            return isSubtitleOverflowing ? "items-start" : "items-center";
        return "items-start";
    };
    const innerContainerClasses = cx("p-2.75 flex", image ? "rounded-b-2" : "rounded-2", getContainerAlignment());
    const inputContainerClasses = cx("flex justify-between w-full overflow-hidden");
    const titleClasses = cx("text-label text-primary", {
        truncate: shouldTruncate,
    });
    const subTitleClasses = cx("text-body text-secondary", {
        "mt-1": title,
        truncate: shouldTruncate,
    });
    const prefixIconClasses = cx("flex", {
        "mr-2": prefixIcon,
    });
    const suffixIconClasses = cx("flex", {
        "ml-2": suffixIcon,
    });
    const textAreaInputClasses = cx("text-label border-none");
    const onCardClick = () => {
        if (disabled)
            return [...selectedValues];
        const isPresentInSelectedValues = selectedValues.some((selectedValue) => selectedValue == value);
        let newSelectedValues = [];
        if (type === "checkbox") {
            newSelectedValues = isPresentInSelectedValues
                ? [...selectedValues.filter((selectedValue) => selectedValue != value)]
                : [...selectedValues, value];
        }
        else {
            newSelectedValues = isPresentInSelectedValues
                ? [...selectedValues]
                : [value];
        }
        onCardSelectionClick(newSelectedValues);
    };
    const getDropdownTriggerTabIndex = () => {
        if (disabled || type === "checkbox")
            return;
        if (selectedValues.length === 0)
            return 0;
        return isCardSelected ? 0 : -1;
    };
    const getContainerTabIndex = () => {
        if (showSelection || disabled)
            return undefined;
        return 0;
    };
    const { cardTitleId, suffixIconId, prefixIconId } = useMemo(() => ({
        cardTitleId: _.uniqueId("card-selection-title-"),
        suffixIconId: (suffixIcon === null || suffixIcon === void 0 ? void 0 : suffixIcon.props.id) || _.uniqueId("card-selection-suffix-"),
        prefixIconId: (prefixIcon === null || prefixIcon === void 0 ? void 0 : prefixIcon.props.id) || _.uniqueId("card-selection-prefix-"),
    }), []);
    const getAriaProps = () => {
        if (mode === "edit") {
            return {
                "aria-label": title,
            };
        }
        const baseProps = {
            "aria-labelledby": cardTitleId,
            "aria-describedby": `${suffixIconId} ${prefixIconId}`,
        };
        if (showSelection) {
            return Object.assign({}, baseProps);
        }
        return Object.assign(Object.assign({}, baseProps), { "aria-checked": isCardSelected, "aria-disabled": disabled, role: type === "checkbox" ? "checkbox" : "radio" });
    };
    const renderSelectOption = () => {
        if (!showSelection)
            return null;
        if (type === "checkbox") {
            return (React.createElement(Checkbox, Object.assign({}, getAriaProps(), { dsVersion: "2.0", size: "medium", disabled: disabled, isChecked: isCardSelected, testId: getTestId({ testId: testId, appendText: "card" }) })));
        }
        return (React.createElement(RadioButton, Object.assign({ dsVersion: "2.0", size: "medium", disabled: disabled }, getAriaProps(), { checked: isCardSelected, name: radioGroupName, shouldStopPropagation: true, onClick: () => {
                onCardSelectionClick([value]);
            }, testId: getTestId({ testId: testId, appendText: "card" }) })));
    };
    return (React.createElement("div", Object.assign({ role: "none" }, (!showSelection && getAriaProps()), { "data-ds-version": "2.0", style: containerStyle, className: containerClasses, tabIndex: getContainerTabIndex(), onClick: onCardClick, onKeyDown: (e) => {
            if (e.key === " ") {
                onCardClick();
                e.stopPropagation();
            }
        }, "data-test-id": getTestId({ testId: testId, appendText: "card" }) }),
        image &&
            React.cloneElement(image, {
                style: { width: "auto" },
            }),
        React.createElement("div", { className: innerContainerClasses, style: Object.assign({ minHeight: dropdownOptions.length > 0 ? "64px" : "0px" }, style) },
            React.createElement("div", { className: inputContainerClasses },
                React.createElement("div", { className: "flex w-full" },
                    prefixIcon && (React.createElement("span", { className: prefixIconClasses },
                        ((_a = prefixIcon === null || prefixIcon === void 0 ? void 0 : prefixIcon.props) === null || _a === void 0 ? void 0 : _a.tooltip) && (React.createElement("span", { "aria-hidden": true, id: prefixIconId, className: "w-0 h-0 hidden" }, prefixIcon.props.tooltip)),
                        React.cloneElement(prefixIcon, {
                            id: prefixIconId,
                            disabled,
                            //Once the new v2 variant colours are added to icons, replace this code block
                            variant: undefined,
                            className: "icon-secondary",
                        }))),
                    React.createElement("div", { className: cx("flex flex-col", { truncate: shouldTruncate }) },
                        React.createElement("div", { className: "flex items-start" },
                            mode === "view" ? (React.createElement(Tooltip, { tooltip: title, visible: showTitleTooltip, dsVersion: "2.0" },
                                React.createElement("span", { id: cardTitleId, className: titleClasses, ref: cardTitleRef }, title))) : (React.createElement(TextAreaInput, { className: textAreaInputClasses, style: { padding: "0" }, minRows: 1, ref: textAreaRef, value: titleValue, onBlur: () => onCardSelectionTitleInputBlur(titleValue), onChange: (e) => setTitleValue(e.target.value), onKeyDown: (e) => e.stopPropagation(), "aria-label": title, dsVersion: "2.0" })),
                            suffixIcon && (React.createElement("span", { className: suffixIconClasses },
                                ((_b = suffixIcon === null || suffixIcon === void 0 ? void 0 : suffixIcon.props) === null || _b === void 0 ? void 0 : _b.tooltip) && (React.createElement("span", { "aria-hidden": true, id: suffixIconId, className: "w-0 h-0 hidden" }, suffixIcon.props.tooltip)),
                                React.cloneElement(suffixIcon, {
                                    id: suffixIconId,
                                    disabled,
                                    //Once the new v2 variant colours are added to icons, replace this code block
                                    variant: undefined,
                                    className: "icon-secondary",
                                })))),
                        subtitle && (React.createElement(Tooltip, { tooltip: subtitle, visible: showSubtitleTooltip, dsVersion: "2.0" },
                            React.createElement("span", { className: subTitleClasses, ref: cardSubtitleRef }, subtitle)))))),
            React.createElement("div", { className: cx("flex gap-2 ml-2", dropdownOptions.length > 0 ? "items-center" : "items-start") },
                React.createElement("div", { role: "none", className: "flex gap-1", onKeyDown: (e) => {
                        if (e.key === " ") {
                            e.stopPropagation();
                        }
                    } },
                    React.isValidElement(suffixElement) && suffixElement,
                    renderSelectOption()),
                dropdownOptions.length > 0 && (React.createElement(Dropdown, { onVisibleChange: (isVisible) => setIsMenuOpen(isVisible), visible: isMenuOpen, overlay: React.createElement(DropdownMenu, { options: dropdownOptions, onClick: (clickedItem) => {
                            onDropdownItemClick(clickedItem);
                            // to stop the card getting clicked
                            clickedItem.domEvent.preventDefault();
                            clickedItem.domEvent.stopPropagation();
                        }, onKeyDown: (e) => {
                            const isEscapeOrTab = e.key === "Escape" || e.key === "Tab";
                            if (isEscapeOrTab)
                                return;
                            e.stopPropagation();
                        }, dsVersion: "2.0" }), disabled: disabled },
                    React.createElement(IconButton, { tabIndex: getDropdownTriggerTabIndex(), size: "medium", variant: "neutral", type: "plain", "aria-label": "More options", "aria-haspopup": "true", "aria-expanded": isMenuOpen, icon: React.createElement(DotsVerticalOutlined, null), onClick: (e) => e.stopPropagation(), onKeyDown: (e) => e.stopPropagation(), dsVersion: "2.0" })))))));
};
//# sourceMappingURL=CardSelection.js.map
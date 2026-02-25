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
import React, { useRef, useState, useEffect, useMemo } from "react";
import cx from "classnames";
import { Checkbox } from "../Checkbox";
import { RadioButton } from "../RadioButton";
import { IconButton } from "../Button";
import { Dropdown, DropdownMenu } from "../Dropdown";
import { TextAreaInput } from "../TextAreaInput";
import { getTestId, noop } from "../../Utils/commonHelpers";
import { DotsHorizontalOutlined } from "@toddle-edu/ds-icons";
import { Tooltip } from "../Tooltip";
import { useDSContext } from "../../Utils/DSContext";
import { CardSelectionV2, } from "../../components/CardSelection";
import _ from "lodash";
const CardSelection = (props) => {
    var _a, _b, _c, _d;
    const { value, type = "checkbox", mode = "view", disabled = false, title = "", subtitle = "", shouldTruncate = false, prefixIcon, suffixIcon, image, selectedValues = [], onCardSelectionClick = noop, onCardSelectionTitleInputBlur = noop, containerStyle = {}, testId = "", dropdownOptions = [], onDropdownItemClick = noop, style = {}, suffixElement, radioGroupName, } = props;
    const [isCardSelected, setIsCardSelected] = useState(false);
    const [isCardHovered, setIsCardHovered] = useState(false);
    const [titleValue, setTitleValue] = useState(title);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [showTitleTooltip, setShowTitleTooltip] = useState(false);
    const [showSubtitleTooltip, setShowSubtitleTooltip] = useState(false);
    useEffect(() => {
        var _a, _b, _c, _d, _e, _f;
        if (mode === "edit") {
            // to put the cursor at the end of the textArea
            (_a = textAreaRef.current) === null || _a === void 0 ? void 0 : _a.focus();
            (_b = textAreaRef.current) === null || _b === void 0 ? void 0 : _b.setSelectionRange((_d = (_c = textAreaRef.current) === null || _c === void 0 ? void 0 : _c.value) === null || _d === void 0 ? void 0 : _d.length, (_f = (_e = textAreaRef.current) === null || _e === void 0 ? void 0 : _e.value) === null || _f === void 0 ? void 0 : _f.length);
        }
    }, [mode]);
    const textAreaRef = useRef(null);
    const cardTitleRef = useRef(null);
    const cardSubtitleRef = useRef(null);
    useEffect(() => {
        setTitleValue(title);
    }, [title]);
    useEffect(() => {
        if (cardTitleRef.current !== null) {
            const { clientHeight, clientWidth, scrollHeight, scrollWidth } = cardTitleRef.current;
            setShowTitleTooltip(shouldTruncate &&
                (clientHeight < scrollHeight || clientWidth < scrollWidth));
        }
        if (cardSubtitleRef.current !== null) {
            const { clientHeight, clientWidth, scrollHeight, scrollWidth } = cardSubtitleRef.current;
            setShowSubtitleTooltip(shouldTruncate &&
                (clientHeight < scrollHeight || clientWidth < scrollWidth));
        }
    }, [shouldTruncate, subtitle, title]);
    useEffect(() => {
        const _isCardSelected = selectedValues.some((selectedValue) => selectedValue == value);
        setIsCardSelected(_isCardSelected);
    }, [selectedValues, value]);
    const containerClasses = cx("rounded-2 flex flex-col w-full ds-card-selection-container-v1", {
        "selected-card border border-borderSelected": isCardSelected && !disabled,
        "unselected-card border border-borderSubtle hover:border-borderHover": !isCardSelected && !disabled,
        "border border-borderSubtle": disabled,
    }, disabled ? "cursor-not-allowed" : "cursor-pointer");
    const innerContainerClasses = cx("p-6 flex flex-col", image ? "rounded-b-2" : "rounded-2");
    const inputContainerClasses = cx("flex justify-between", subtitle.length > 0 ? "mb-2 items-start" : "items-center");
    const titleContainerClasses = cx("flex overflow-hidden");
    const titleClasses = cx("text-label-2", {
        "text-textDisabled": disabled,
        truncate: shouldTruncate,
    });
    const subTitleClasses = cx("text-body-1", {
        "text-textDisabled": disabled,
        truncate: shouldTruncate,
    });
    const prefixIconClasses = cx("flex", {
        "mr-2": prefixIcon,
    });
    const suffixIconClasses = cx("flex", {
        "ml-2": suffixIcon,
    });
    const dropdowTriggerClasses = cx({
        "opacity-1 mr-3": isCardHovered,
        "opacity-0 !w-0 !h-0": !isCardHovered,
    });
    const textAreaInputClasses = cx("text-label-2 border-none");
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
    const getTabIndex = () => {
        if (disabled || type === "checkbox")
            return;
        if (selectedValues.length === 0)
            return 0;
        return isCardSelected ? 0 : -1;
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
        return {
            "aria-labelledby": cardTitleId,
            "aria-describedby": `${suffixIconId} ${prefixIconId}`,
        };
    };
    return (React.createElement("div", { role: "none", "data-ds-version": "1.0", style: containerStyle, className: containerClasses, onClick: onCardClick, onFocusCapture: () => {
            setIsCardHovered(true);
        }, onBlurCapture: () => {
            setIsCardHovered(false);
        }, "data-test-id": getTestId({ testId: testId, appendText: "card" }), onMouseEnter: () => setIsCardHovered(true), onMouseLeave: () => setIsCardHovered(false) },
        image &&
            React.cloneElement(image, {
                style: { width: "auto" },
            }),
        React.createElement("div", { className: innerContainerClasses, style: style },
            React.createElement("div", { className: inputContainerClasses },
                React.createElement("div", { className: titleContainerClasses },
                    prefixIcon && (React.createElement("span", { className: prefixIconClasses },
                        ((_a = prefixIcon === null || prefixIcon === void 0 ? void 0 : prefixIcon.props) === null || _a === void 0 ? void 0 : _a.tooltip) && (React.createElement("span", { "aria-hidden": true, id: prefixIconId, className: "w-0 h-0 hidden" }, prefixIcon.props.tooltip)),
                        React.cloneElement(prefixIcon, {
                            id: prefixIconId,
                            disabled,
                            variant: (_b = prefixIcon.props.variant) !== null && _b !== void 0 ? _b : "default",
                        }))),
                    mode === "view" ? (React.createElement(Tooltip, { tooltip: title, visible: showTitleTooltip },
                        React.createElement("span", { id: cardTitleId, className: titleClasses, ref: cardTitleRef }, title))) : (React.createElement(TextAreaInput, { className: textAreaInputClasses, "aria-label": title, style: { padding: "0" }, minRows: 1, ref: textAreaRef, value: titleValue, onBlur: () => {
                            onCardSelectionTitleInputBlur(titleValue);
                        }, onChange: (e) => {
                            setTitleValue(e.target.value);
                        }, onKeyDown: (e) => e.stopPropagation() })),
                    suffixIcon && (React.createElement("span", { className: suffixIconClasses },
                        ((_c = suffixIcon === null || suffixIcon === void 0 ? void 0 : suffixIcon.props) === null || _c === void 0 ? void 0 : _c.tooltip) && (React.createElement("span", { "aria-hidden": true, id: suffixIconId, className: "w-0 h-0 hidden" }, suffixIcon.props.tooltip)),
                        React.cloneElement(suffixIcon, {
                            id: suffixIconId,
                            disabled,
                            variant: (_d = suffixIcon.props.variant) !== null && _d !== void 0 ? _d : "default",
                        })))),
                React.createElement("div", { className: "flex ml-2" },
                    dropdownOptions.length > 0 && (React.createElement(Dropdown, { onVisibleChange: (isVisible) => setIsMenuOpen(isVisible), visible: isMenuOpen, disabled: disabled, overlay: React.createElement(DropdownMenu, { options: dropdownOptions, onClick: (clickedItem) => {
                                onDropdownItemClick(clickedItem);
                                // to stop the card getting clicked
                                clickedItem.domEvent.preventDefault();
                                clickedItem.domEvent.stopPropagation();
                            }, onKeyDown: (e) => {
                                // to stop the card getting clicked
                                const isEscapeOrTab = e.key === "Escape" || e.key === "Tab";
                                if (isEscapeOrTab)
                                    return;
                                e.stopPropagation();
                            } }) },
                        React.createElement(IconButton, { tabIndex: getTabIndex(), className: dropdowTriggerClasses, "aria-label": "More options", "aria-haspopup": "true", "aria-expanded": isMenuOpen, size: "xx-small", variant: "plain", icon: React.createElement(DotsHorizontalOutlined, null), onClick: (e) => {
                                // to stop the card getting clicked
                                e.stopPropagation();
                            }, onKeyDown: (e) => e.stopPropagation() }))),
                    React.createElement("div", { className: "flex gap-1" },
                        suffixElement && suffixElement,
                        type === "checkbox" ? (React.createElement(Checkbox, Object.assign({}, getAriaProps(), { disabled: disabled, isChecked: isCardSelected, testId: getTestId({ testId: testId, appendText: "card" }) }))) : (React.createElement(RadioButton, Object.assign({}, getAriaProps(), { shouldStopPropagation: true, onClick: () => {
                                onCardSelectionClick([value]);
                            }, disabled: disabled, checked: isCardSelected, name: radioGroupName, testId: getTestId({ testId: testId, appendText: "card" }) })))))),
            subtitle && (React.createElement(Tooltip, { tooltip: subtitle, visible: showSubtitleTooltip },
                React.createElement("span", { className: subTitleClasses, ref: cardSubtitleRef }, subtitle))))));
};
const CardSelectionSelector = (props) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    if (finalDsVersion === "2.0") {
        return React.createElement(CardSelectionV2, Object.assign({}, rest));
    }
    return React.createElement(CardSelection, Object.assign({}, rest));
};
CardSelectionSelector.displayName = "Card Selection";
export { CardSelectionSelector as CardSelection };
//# sourceMappingURL=CardSelection.js.map
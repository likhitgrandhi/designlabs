import React, { useState } from "react";
import cx from "classnames";
import { CaretDownFilled, CaretUpFilled } from "@toddle-edu/ds-icons";
import { TierOneOption } from "./TierOneContainer";
import { getTestId } from "../../Utils/commonHelpers";
import { Checkbox } from "../Checkbox";
import { IconButton } from "../Button/IconButton";
import { Divider } from "../../components/SideNavigation/commonHelpers";
export const TierTwoOption = ({ option: { key, title, subtext, isDivider, prefix, suffix, listType, isDisabled, children = [], hasCheckbox, isExpanded = false, }, theme, selectedOptionKey, onClick, isParentDisabled = false, options, rootKey, showSuffixOnHover = false, testId, onCheckboxClick, checkboxesState, parentHasCheckbox, showCheckboxesForAll, }) => {
    const [isAccordionOpen, setIsAccordionOpen] = useState(isExpanded);
    const _isDisabled = isDisabled || isParentDisabled;
    const tierTwoOptionClasses = cx("group/tier flex justify-between items-center relative px-6 py-2", !_isDisabled
        ? listType === "accordion"
            ? cx("cursor-pointer", {
                "hover:bg-surfaceHover": theme === "white",
                "hover:bg-surfaceSubtleHover": theme === "subtle",
                "hover:bg-surfaceDarkHover": theme === "dark",
            })
            : ""
        : cx(listType === "accordion" ? "cursor-not-allowed" : "", theme !== "dark" ? "bg-surfaceDisabled" : ""));
    const tierTwoOptionTitleClasses = cx("heading-6 line-height-24", theme !== "dark"
        ? !_isDisabled
            ? "text-textDefault"
            : "text-textDisabled"
        : !_isDisabled
            ? "text-textOn"
            : "text-textOnDisabled");
    const tierTwoOptionSubtextClasses = cx("text-body-3 line-height-16 mt-0.5", theme !== "dark"
        ? !_isDisabled
            ? "text-textSubtle"
            : "text-textDisabled"
        : !_isDisabled
            ? "text-textOnSubtle"
            : "text-textOnDisabled");
    const tierOneOptionsContainerClasses = cx("unstyled-list", {
        "accordion-closed": listType === "accordion" && !isAccordionOpen,
        "accordion-open": (listType === "accordion" && isAccordionOpen) || listType === "plain",
    });
    const tierTwoOptionSuffixClasses = cx("items-start", !showSuffixOnHover
        ? "flex ml-3"
        : "hidden group-hover/tier:flex group-hover/tier:ml-3");
    const optionCheckbox = checkboxesState === null || checkboxesState === void 0 ? void 0 : checkboxesState.find((option) => option.key === key);
    // show checkbox if hasCheckbox for option is true
    // show checkbox if hasCheckbox for option is not false and parent has checkbox)
    // show checkbox if showCheckboxesForAll is true and for parent and option checkbox is not false
    const showCheckbox = hasCheckbox === true ||
        (parentHasCheckbox && hasCheckbox !== false) ||
        (showCheckboxesForAll &&
            parentHasCheckbox !== false &&
            hasCheckbox !== false);
    if (isDivider)
        return React.createElement(Divider, { theme: theme !== "dark" ? "light" : "dark" });
    else
        return (React.createElement(React.Fragment, null,
            title && (React.createElement("li", { id: "2", key: key, className: tierTwoOptionClasses, onClick: () => setIsAccordionOpen(!isAccordionOpen), "data-test-id": getTestId({
                    testId,
                    appendText: `sideNavigation-tier2-${key}`,
                }) },
                React.createElement("div", { className: "flex items-start w-full" },
                    showCheckbox && (React.createElement("div", { className: "flex mr-3 pt-0.5" },
                        React.createElement(Checkbox, { shouldStopPropagation: true, isChecked: optionCheckbox === null || optionCheckbox === void 0 ? void 0 : optionCheckbox.isChecked, isIndeterminate: optionCheckbox === null || optionCheckbox === void 0 ? void 0 : optionCheckbox.isIndeterminate, onChange: () => {
                                if (onCheckboxClick)
                                    onCheckboxClick(key);
                            }, disabled: isDisabled }))),
                    prefix && React.createElement("div", { className: "flex mr-3 pt-0.5" }, prefix),
                    React.createElement("div", { className: "w-full flex justify-between" },
                        title && (React.createElement("div", { className: "flex flex-col" },
                            React.createElement("div", { dir: "auto", className: tierTwoOptionTitleClasses }, title),
                            subtext && (React.createElement("div", { dir: "auto", className: tierTwoOptionSubtextClasses }, subtext)))),
                        suffix && (React.createElement("div", { onClick: (e) => e.stopPropagation(), className: tierTwoOptionSuffixClasses }, suffix)))),
                listType === "accordion" &&
                    (isAccordionOpen ? (React.createElement(IconButton, { variant: "plain", size: "medium", theme: theme !== "dark" ? "light" : "dark", icon: React.createElement(CaretUpFilled, null), style: {
                            height: "24px",
                            width: "24px",
                            padding: "2px",
                        } })) : (React.createElement(IconButton, { variant: "plain", size: "medium", theme: theme !== "dark" ? "light" : "dark", icon: React.createElement(CaretDownFilled, null), style: {
                            height: "24px",
                            width: "24px",
                            padding: "2px",
                        } }))))),
            React.createElement("ul", { className: tierOneOptionsContainerClasses }, children.map((tierOneOptionKey) => (React.createElement(TierOneOption, { key: tierOneOptionKey, option: options[tierOneOptionKey], theme: theme, selectedOptionKey: selectedOptionKey, onClick: onClick, isParentDisabled: _isDisabled, options: options, rootKey: rootKey, testId: testId, showSuffixOnHover: showSuffixOnHover, parentHasCheckbox: showCheckbox, onCheckboxClick: onCheckboxClick, checkboxesState: checkboxesState, showCheckboxesForAll: showCheckboxesForAll })))),
            title && React.createElement(Divider, { theme: theme !== "dark" ? "light" : "dark" })));
};
//# sourceMappingURL=TierTwoContainer.js.map
import React, { useState } from "react";
import cx from "classnames";
import { CaretDownFilled, CaretUpFilled } from "@toddle-edu/ds-icons";
import { TierTwoOption } from "./TierTwoContainer";
import { TierOneOption } from "./TierOneContainer";
import { getTestId } from "../../Utils/commonHelpers";
import { Checkbox } from "../Checkbox";
import { IconButton } from "../Button/IconButton";
import { Divider } from "../../components/SideNavigation/commonHelpers";
export const TierThreeOption = ({ option: { key, title, subtext, prefix, suffix, listType, isDisabled, children = [], hasCheckbox, isExpanded = false, }, theme, selectedOptionKey, onClick, options, rootKey, showSuffixOnHover = false, testId, onCheckboxClick, checkboxesState, parentHasCheckbox, showCheckboxesForAll, }) => {
    const [isAccordionOpen, setIsAccordionOpen] = useState(isExpanded);
    const tierThreeOptionClasses = cx("group/tier flex justify-between items-center px-6 py-3", !isDisabled
        ? listType === "accordion"
            ? cx("cursor-pointer", {
                "hover:bg-surfaceHover": theme === "white",
                "hover:bg-surfaceSubtleHover": theme === "subtle",
                "hover:bg-surfaceDarkHover": theme === "dark",
            })
            : ""
        : cx(listType === "accordion" ? "cursor-not-allowed" : "", theme !== "dark" ? "bg-surfaceDisabled" : ""));
    const tierThreeOptionTitleClasses = cx("text-pre-title-1 line-height-24", theme !== "dark"
        ? !isDisabled
            ? "text-textDefault"
            : "text-textDisabled"
        : !isDisabled
            ? "text-textOn"
            : "text-textOnDisabled");
    const tierThreeOptionSubtextClasses = cx("text-subtitle-2 line-height-22 mt-2", theme !== "dark"
        ? !isDisabled
            ? "text-textSubtle"
            : "text-textDisabled"
        : !isDisabled
            ? "text-textOnSubtle"
            : "text-textOnDisabled");
    const tierThreeOptionSuffixClasses = cx("items-start", !showSuffixOnHover
        ? "flex ml-3"
        : "hidden group-hover/tier:flex group-hover/tier:ml-3");
    const tierTwoOptionsContainerClasses = cx("unstyled-list", {
        "accordion-closed": listType === "accordion" && !isAccordionOpen,
        "accordion-open": listType === "accordion" && isAccordionOpen,
    });
    const shouldAddDivider = !children.some((tierTwoOptionKey) => options[tierTwoOptionKey].title);
    const optionCheckbox = checkboxesState === null || checkboxesState === void 0 ? void 0 : checkboxesState.find((option) => option.key === key);
    // show checkbox if hasCheckbox for option is true
    // show checkbox if hasCheckbox for option is not false and parent has checkbox)
    // show checkbox if showCheckboxesForAll is true and for parent and option checkbox is not false
    const showCheckbox = hasCheckbox === true ||
        (parentHasCheckbox && hasCheckbox !== false) ||
        (showCheckboxesForAll &&
            parentHasCheckbox !== false &&
            hasCheckbox !== false);
    return (React.createElement(React.Fragment, null,
        title && (React.createElement("li", { id: "3", className: tierThreeOptionClasses, key: key, onClick: () => setIsAccordionOpen(!isAccordionOpen), "data-test-id": getTestId({
                testId,
                appendText: `sideNavigation-tier3-${key}`,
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
                        React.createElement("div", { dir: "auto", className: tierThreeOptionTitleClasses }, title),
                        subtext && (React.createElement("div", { dir: "auto", className: tierThreeOptionSubtextClasses }, subtext)))),
                    suffix && (React.createElement("div", { onClick: (e) => e.stopPropagation(), className: tierThreeOptionSuffixClasses }, suffix)))),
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
        React.createElement("ul", { className: tierTwoOptionsContainerClasses }, children.map((tierTwoOptionKey) => {
            switch (options[tierTwoOptionKey].tier) {
                case 2:
                    return (React.createElement(TierTwoOption, { key: tierTwoOptionKey, option: options[tierTwoOptionKey], theme: theme, selectedOptionKey: selectedOptionKey, onClick: onClick, options: options, rootKey: rootKey, testId: testId, showSuffixOnHover: showSuffixOnHover, parentHasCheckbox: showCheckbox, onCheckboxClick: onCheckboxClick, checkboxesState: checkboxesState, showCheckboxesForAll: showCheckboxesForAll }));
                case 1:
                default:
                    return (React.createElement(TierOneOption, { key: tierTwoOptionKey, option: options[tierTwoOptionKey], theme: theme, selectedOptionKey: selectedOptionKey, onClick: onClick, options: options, rootKey: rootKey, testId: testId, showSuffixOnHover: showSuffixOnHover, parentHasCheckbox: showCheckbox, onCheckboxClick: onCheckboxClick, checkboxesState: checkboxesState, showCheckboxesForAll: showCheckboxesForAll }));
            }
        })),
        title && shouldAddDivider && (React.createElement(Divider, { theme: theme !== "dark" ? "light" : "dark" }))));
};
//# sourceMappingURL=TierThreeContainer.js.map
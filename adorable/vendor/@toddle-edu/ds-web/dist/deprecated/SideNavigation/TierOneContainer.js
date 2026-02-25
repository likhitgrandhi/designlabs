import React, { useContext } from "react";
import cx from "classnames";
import SliderSubmenuContext from "../../components/SideNavigation/context/SideNavigationSliderSubmenuContext";
import { noop } from "lodash";
import { getTestId } from "../../Utils/commonHelpers";
import { Checkbox } from "../Checkbox";
import { Divider, SiderSubmenuIcon, getParentOptionKey, } from "../../components/SideNavigation/commonHelpers";
let globalShowSuffixOnHover = false;
const tierOneOptionClasses = (_isDisabled, theme, isOptionSelected, isArchived, isNextArchived) => cx("group/tier flex items-center relative px-6 py-3", !_isDisabled ? "cursor-pointer" : "cursor-not-allowed", theme !== "dark"
    ? !_isDisabled
        ? !isOptionSelected
            ? "hover:bg-surfaceSubtleHover"
            : "bg-surfaceActive"
        : "bg-surfaceDisabled"
    : !_isDisabled
        ? !isOptionSelected
            ? "hover:bg-surfaceDarkHover"
            : "bg-surfaceDarkActive"
        : "", isArchived
    ? theme !== "dark"
        ? "border-borderSubtle border-t-1"
        : "border-borderActive border-t-1"
    : "", isArchived && !isOptionSelected
    ? theme !== "dark"
        ? "archived"
        : "archived-dark"
    : "", isArchived && isOptionSelected
    ? theme !== "dark"
        ? "archived-active"
        : "archived-dark-active"
    : "", isArchived && !_isDisabled && !isOptionSelected
    ? theme !== "dark"
        ? "hover:archived-hover"
        : "hover:archived-dark-hover"
    : "", isArchived && !isNextArchived ? "border-b-1" : "");
const tierOneOptionTextClasses = (_isDisabled, theme, isOptionSelected) => theme !== "dark"
    ? !_isDisabled
        ? !isOptionSelected
            ? "text-textSubtle group-hover/tier:text-textDefault"
            : "text-textDefault"
        : "text-textDisabled"
    : !_isDisabled
        ? !isOptionSelected
            ? "text-textOnSubtle group-hover/tier:text-textOnDefault"
            : "text-textOnDefault"
        : "text-textOnDisabled";
const tierOneOptionTitleClasses = (_isDisabled, theme, isOptionSelected) => cx("text-body-1 line-height-24", tierOneOptionTextClasses(_isDisabled, theme, isOptionSelected));
const tierOneOptionSubtextClasses = (_isDisabled, theme, isOptionSelected) => cx("text-body-3 line-height-16", tierOneOptionTextClasses(_isDisabled, theme, isOptionSelected));
const handleBackButtonClick = (keyedOptions, key, setRootNodeKey, setSliderSubemenuHeader, onBackClickCallback, _isDisabled, theme, isOptionSelected, rootKey, testId) => {
    const targetParentKey = getParentOptionKey(key, keyedOptions, rootKey);
    setRootNodeKey(targetParentKey);
    setSliderSubemenuHeader(targetParentKey === "root"
        ? undefined
        : renderSliderSubmenuHeader(keyedOptions, targetParentKey, _isDisabled, theme, isOptionSelected, setRootNodeKey, setSliderSubemenuHeader, onBackClickCallback, rootKey, testId));
    onBackClickCallback(targetParentKey);
};
const renderTierOneOption = (keyedOptions, key, _isDisabled, theme, isOptionSelected, showSuffixOnHover, showCheckbox, onCheckboxClick, checkboxesState) => {
    const tierOneOptionSuffixClasses = cx("items-start", !showSuffixOnHover
        ? "flex ml-3"
        : "hidden group-hover/tier:flex group-hover/tier:ml-3");
    const optionCheckbox = checkboxesState === null || checkboxesState === void 0 ? void 0 : checkboxesState.find((option) => option.key === key);
    return (React.createElement(React.Fragment, null,
        showCheckbox && (React.createElement("div", { className: "flex mr-3 pt-0.5" },
            React.createElement(Checkbox, { shouldStopPropagation: true, isChecked: optionCheckbox === null || optionCheckbox === void 0 ? void 0 : optionCheckbox.isChecked, isIndeterminate: optionCheckbox === null || optionCheckbox === void 0 ? void 0 : optionCheckbox.isIndeterminate, onChange: () => {
                    if (onCheckboxClick)
                        onCheckboxClick(key);
                }, disabled: _isDisabled }))),
        keyedOptions[key].prefix && (React.createElement("div", { className: "flex mr-3 pt-0.5" }, keyedOptions[key].prefix)),
        React.createElement("div", { className: "w-full flex justify-between" },
            keyedOptions[key].title && (React.createElement("div", { className: "flex flex-col" },
                React.createElement("div", { dir: "auto", className: tierOneOptionTitleClasses(_isDisabled, theme, isOptionSelected) }, keyedOptions[key].title),
                keyedOptions[key].subtext && (React.createElement("div", { dir: "auto", className: tierOneOptionSubtextClasses(_isDisabled, theme, isOptionSelected) }, keyedOptions[key].subtext)))),
            keyedOptions[key].suffix && (React.createElement("div", { onClick: (e) => e.stopPropagation(), className: tierOneOptionSuffixClasses }, keyedOptions[key].suffix)))));
};
export const renderSliderSubmenuHeader = (keyedOptions, key, _isDisabled, theme, isOptionSelected, setRootNodeKey, setSliderSubemenuHeader, onBackClickCallback, rootKey, testId) => {
    return (React.createElement("li", { className: tierOneOptionClasses(_isDisabled, theme, isOptionSelected), onClick: () => handleBackButtonClick(keyedOptions, key, setRootNodeKey, setSliderSubemenuHeader, onBackClickCallback, _isDisabled, theme, isOptionSelected, rootKey, testId), "data-test-id": getTestId({
            testId,
            appendText: `sideNavigation-submenuHeader-${key}`,
        }) },
        React.createElement("div", { className: "flex items-center gap-1 w-full" },
            React.createElement(SiderSubmenuIcon, { theme: theme !== "dark" ? "light" : "dark", direction: "left" }),
            renderTierOneOption(keyedOptions, key, _isDisabled, theme, isOptionSelected, globalShowSuffixOnHover))));
};
export const TierOneOption = ({ option: { key, title, subtext, isDivider, prefix, suffix, isDisabled, isSliderSubmenu = false, children = [], isArchived, hasCheckbox, }, theme, onClick = noop, selectedOptionKey, isParentDisabled = false, options, rootKey, showSuffixOnHover = false, testId, parentHasCheckbox, onCheckboxClick, checkboxesState, showCheckboxesForAll, }) => {
    const sliderSubmenuContext = useContext(SliderSubmenuContext);
    const { setSliderSubemenuHeader, setRootNodeKey, onBackClickCallback } = sliderSubmenuContext;
    globalShowSuffixOnHover = showSuffixOnHover;
    const _isDisabled = isDisabled || isParentDisabled;
    const isOptionSelected = selectedOptionKey === key;
    const selectedTabClasses = cx("absolute left-0 h-full w-1", theme !== "dark" ? "bg-borderActive" : "bg-interactiveOneDefault");
    let isNextArchived = null;
    const keyList = Object.keys(options);
    keyList === null || keyList === void 0 ? void 0 : keyList.forEach((objKey, idx) => {
        if (options[objKey].key === key) {
            if (keyList[idx + 1] && options[keyList[idx + 1]].isArchived) {
                isNextArchived = true;
            }
        }
    });
    // handleSliderClick
    const handleSliderClick = () => {
        if (isSliderSubmenu) {
            setRootNodeKey(key);
            setSliderSubemenuHeader(renderSliderSubmenuHeader(options, key, _isDisabled, theme, isOptionSelected, setRootNodeKey, setSliderSubemenuHeader, onBackClickCallback, rootKey, testId));
            onClick(key);
        }
        else
            !_isDisabled && onClick(key);
    };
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
        return (React.createElement(React.Fragment, null, title && (React.createElement("li", { id: "1", className: tierOneOptionClasses(_isDisabled, theme, isOptionSelected, isArchived, isNextArchived), onClick: handleSliderClick, "data-test-id": getTestId({
                testId,
                appendText: `sideNavigation-tier1-${isSliderSubmenu ? "submenu-" : ""}${key}`,
            }), "data-checked": isOptionSelected },
            isOptionSelected && React.createElement("div", { className: selectedTabClasses }),
            React.createElement("div", { className: "flex items-center w-full" }, renderTierOneOption(options, key, _isDisabled, theme, isOptionSelected, showSuffixOnHover, showCheckbox, onCheckboxClick, checkboxesState)),
            isSliderSubmenu && children && children.length > 0 && (React.createElement(SiderSubmenuIcon, { theme: theme !== "dark" ? "light" : "dark", direction: "right" }))))));
};
//# sourceMappingURL=TierOneContainer.js.map
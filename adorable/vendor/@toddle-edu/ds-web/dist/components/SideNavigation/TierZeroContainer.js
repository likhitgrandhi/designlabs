import React, { isValidElement, useContext, useEffect, useMemo, useRef, } from "react";
import cx from "classnames";
import SliderSubmenuContext from "./context/SideNavigationSliderSubmenuContext";
import { SideNavigationHeader, } from "./SideNavigation";
import { noop } from "lodash";
import { DividerV2, SiderSubmenuIcon, getParentOptionKey, getTextWithMatchingText, renderAffixElement, } from "./commonHelpers";
import { getTestId } from "../../Utils/commonHelpers";
import { Checkbox } from "../../deprecated/Checkbox";
import { Tooltip } from "../../deprecated/Tooltip";
import useTooltipVisibilityObserver from "../../hooks/useTooltipVisibilityObserver";
import { LeftArrowCircleOutlined } from "@toddle-edu/ds-icons";
import { IconButton } from "../../deprecated/Button";
import _ from "lodash";
let globalShowSuffixOnHover = false;
const tierZeroOptionClasses = (_isDisabled, isOptionSelected, theme) => {
    const lightThemeClasses = cx("keyboard-focus-ring !outline-offset-[-1px]", isOptionSelected && "bg-surface-primary-active", !_isDisabled ? "cursor-pointer" : "cursor-not-allowed", _isDisabled
        ? "bg-surface-primary-disabled"
        : "hover:bg-surface-primary-hover");
    const subtleThemeClasses = cx({
        "bg-[var(--neutral-800)]": isOptionSelected,
        "cursor-pointer bg-surface-secondary-enabled": !_isDisabled,
        "cursor-not-allowed bg-surface-primary-disabled": _isDisabled,
        "hover:bg-surface-secondary-hover": !_isDisabled && !isOptionSelected,
    });
    return cx("group/tier flex items-center relative pl-12 pr-5 py-2 mb-1", theme === "light" && lightThemeClasses, theme === "subtle" && subtleThemeClasses);
};
const fontColour = (isOptionSelected, theme) => {
    if (theme === "light" && !isOptionSelected)
        return "text-secondary group-hover/tier:text-primary";
    return "text-primary";
};
const tierZeroOptionTitleClasses = (_isDisabled, isOptionSelected, theme) => cx("line-height-20 truncate", isOptionSelected ? "text-label-3" : "text-body-2", _isDisabled ? "text-disabled" : fontColour(isOptionSelected, theme));
const tierZeroOptionSubtextClasses = (_isDisabled) => cx("text-body-3 line-height-16 mt-0.5 truncate", _isDisabled ? "text-disabled" : "text-primary");
const handleBackButtonClick = (keyedOptions, key, setRootNodeKey, setSliderSubemenuHeader, onBackClickCallback, _isDisabled, isOptionSelected, rootKey, theme, testId) => {
    const targetParentKey = getParentOptionKey(key, keyedOptions, rootKey);
    setRootNodeKey(targetParentKey);
    setSliderSubemenuHeader(targetParentKey === "root"
        ? undefined
        : renderSliderSubmenuHeader(keyedOptions, targetParentKey, _isDisabled, isOptionSelected, theme, setRootNodeKey, setSliderSubemenuHeader, onBackClickCallback, rootKey, testId));
    onBackClickCallback(targetParentKey);
};
const BackButton = ({ keyedOptions, optionKey, setRootNodeKey, setSliderSubemenuHeader, onBackClickCallback, _isDisabled, isOptionSelected, rootKey, theme, testId, }) => {
    const backButtonRef = useRef(null);
    /**
     * Using requestAnimationFrame ensures focus is set after the DOM has been painted,
     * preventing race conditions where the button might not be fully rendered yet.
     * This helps maintain accessibility by ensuring the focus is correctly applied.
     */
    useEffect(() => {
        const frameId = requestAnimationFrame(() => {
            if (backButtonRef.current) {
                backButtonRef.current.focus();
            }
        });
        return () => cancelAnimationFrame(frameId);
    }, []);
    return (React.createElement(IconButton, { ref: backButtonRef, dsVersion: "2.0", type: "plain", size: "medium", variant: "neutral", isCompact: true, icon: React.createElement(LeftArrowCircleOutlined, null), onClick: () => handleBackButtonClick(keyedOptions, optionKey, setRootNodeKey, setSliderSubemenuHeader, onBackClickCallback, _isDisabled, isOptionSelected, rootKey, theme, testId), "aria-label": "Go back to previous menu", onKeyDown: (e) => {
            if (e.key === "Enter") {
                handleBackButtonClick(keyedOptions, optionKey, setRootNodeKey, setSliderSubemenuHeader, onBackClickCallback, _isDisabled, isOptionSelected, rootKey, theme, testId);
            }
        }, testId: getTestId({
            testId,
            appendText: `sideNavigation-submenuHeader-${optionKey}`,
        }) }));
};
export const renderSliderSubmenuHeader = (keyedOptions, key, _isDisabled, isOptionSelected, theme, setRootNodeKey, setSliderSubemenuHeader, onBackClickCallback, rootKey, testId, header, sliderSubmenu) => {
    const { prefix, title, subtext, children = [] } = keyedOptions[key] || {};
    const { prefix: sliderSubmenuPrefixIcon, subtext: sliderSubmenuHeaderSubtext, } = sliderSubmenu || {};
    const { showCascadingMenuSearchInput, hasSearch, searchPlaceholder, onSearchTextChange, loader, isCollapsible, isCascadingMenu, noResultLabel, triggerCascadingMenuOnClick, suffix, onCheckboxClick, onCascadingOptionClick, onCascadingMenuSearchTextChange, } = header || {};
    const getPrefix = () => {
        if (_.isUndefined(sliderSubmenuPrefixIcon) && prefix) {
            return prefix;
        }
        return isValidElement(sliderSubmenuPrefixIcon)
            ? sliderSubmenuPrefixIcon
            : null;
    };
    const _subtext = (() => {
        if (!_.isUndefined(sliderSubmenuHeaderSubtext)) {
            return sliderSubmenuHeaderSubtext;
        }
        if (subtext) {
            return subtext;
        }
        return null;
    })();
    const prefixIcon = (React.createElement("span", { className: "flex gap-2 items-center" },
        React.createElement(BackButton, { keyedOptions: keyedOptions, optionKey: key, setRootNodeKey: setRootNodeKey, setSliderSubemenuHeader: setSliderSubemenuHeader, onBackClickCallback: onBackClickCallback, _isDisabled: _isDisabled, isOptionSelected: isOptionSelected, rootKey: rootKey, theme: theme, testId: testId }),
        getPrefix()));
    return (React.createElement("div", { className: "w-full" },
        React.createElement(SideNavigationHeader, { prefix: prefixIcon, showCascadingMenuSearchInput: showCascadingMenuSearchInput, cascadingMenuOptions: children, heading: title, subtext: _subtext, hasSearch: hasSearch, hasSliderHeader: true, searchPlaceholder: searchPlaceholder, onSearchTextChange: onSearchTextChange, loader: loader, isCollapsible: isCollapsible, isCascadingMenu: isCascadingMenu, noResultLabel: noResultLabel, triggerCascadingMenuOnClick: triggerCascadingMenuOnClick, suffix: suffix, testId: testId, onCheckboxClick: onCheckboxClick, onCascadingOptionClick: onCascadingOptionClick, onCascadingMenuSearchTextChange: onCascadingMenuSearchTextChange })));
};
const RenderTierZeroOption = ({ keyedOptions, optionKey, _isDisabled, isMatchingTextEnabled = false, isOptionSelected, isSideNavExpandedCompletely, theme, showSuffixOnHover, showCheckbox, onCheckboxClick, checkboxesState, searchText = "", testId, isSliderSubmenu, isCascadingOption, }) => {
    const tierZeroOptionSuffixClasses = cx("items-start", !showSuffixOnHover
        ? "flex ml-2"
        : "hidden group-hover/tier:flex group-hover/tier:ml-2");
    const optionCheckbox = checkboxesState === null || checkboxesState === void 0 ? void 0 : checkboxesState.find((option) => option.key === optionKey);
    const titleContainerRef = useRef(null);
    const subtextContainerRef = useRef(null);
    const isTitleTruncated = useTooltipVisibilityObserver({
        elementRef: titleContainerRef,
        dependencies: [
            keyedOptions[optionKey].title,
            keyedOptions,
            isSideNavExpandedCompletely,
        ],
    });
    const isSubtextTruncated = useTooltipVisibilityObserver({
        elementRef: subtextContainerRef,
        dependencies: [
            keyedOptions[optionKey].subtext,
            keyedOptions,
            isSideNavExpandedCompletely,
        ],
    });
    const iconSize = keyedOptions[optionKey].iconSize;
    const _iconSize = isCascadingOption ? iconSize : undefined;
    const labelId = useMemo(() => _.uniqueId("tier-zero-label-"), []);
    return (React.createElement(React.Fragment, null,
        showCheckbox && (React.createElement("div", { className: "flex mr-2 pt-0.5" },
            React.createElement(Checkbox, { dsVersion: "2.0", testId: getTestId({
                    testId,
                    appendText: `sideNavigation${isSliderSubmenu ? "-submenu" : ""}-tier0-${optionKey}`,
                }), shouldStopPropagation: true, isChecked: optionCheckbox === null || optionCheckbox === void 0 ? void 0 : optionCheckbox.isChecked, isIndeterminate: optionCheckbox === null || optionCheckbox === void 0 ? void 0 : optionCheckbox.isIndeterminate, onChange: () => {
                    if (onCheckboxClick)
                        onCheckboxClick(optionKey);
                }, disabled: _isDisabled, "aria-labelledby": labelId }))),
        keyedOptions[optionKey].prefix && (React.createElement("div", { className: "flex mr-2 pt-0.5" }, renderAffixElement(keyedOptions[optionKey].prefix, _isDisabled, _iconSize))),
        React.createElement("div", { className: cx("w-full flex justify-between min-w-0", !!keyedOptions[optionKey].subtext ? "items-start" : "items-center") },
            keyedOptions[optionKey].title && (React.createElement("div", { className: "flex flex-col min-w-0" },
                React.createElement(Tooltip, { dsVersion: "2.0", tooltip: keyedOptions[optionKey].title, visible: isTitleTruncated, placement: "bottomLeft", align: { offset: [0, -4] } },
                    React.createElement("div", { dir: "auto", className: tierZeroOptionTitleClasses(_isDisabled, isOptionSelected, theme !== null && theme !== void 0 ? theme : "light"), ref: titleContainerRef, id: labelId }, getTextWithMatchingText(isMatchingTextEnabled, keyedOptions[optionKey].title, searchText))),
                keyedOptions[optionKey].subtext && (React.createElement(Tooltip, { dsVersion: "2.0", tooltip: keyedOptions[optionKey].subtext, visible: isSubtextTruncated, placement: "bottomLeft", align: { offset: [0, -4] } },
                    React.createElement("div", { dir: "auto", className: tierZeroOptionSubtextClasses(_isDisabled), ref: subtextContainerRef }, keyedOptions[optionKey].subtext))))),
            keyedOptions[optionKey].suffix && (React.createElement("div", { onClick: (e) => e.stopPropagation(), className: tierZeroOptionSuffixClasses }, renderAffixElement(keyedOptions[optionKey].suffix, _isDisabled))))));
};
export const TierZeroOption = ({ option: { key, title, subtext, isDivider, isDisabled, isSliderSubmenu = false, children = [], hasCheckbox, sliderSubmenu = {}, }, onClick = noop, selectedOptionKey, isParentDisabled = false, options, rootKey, showSuffixOnHover = false, testId, parentHasCheckbox, onCheckboxClick, checkboxesState, showCheckboxesForAll, isCascadingOption, }) => {
    const sliderSubmenuContext = useContext(SliderSubmenuContext);
    const { isMatchingTextEnabled, isSideNavExpandedCompletely, setSliderSubemenuHeader, setRootNodeKey, onBackClickCallback, searchText, theme, } = sliderSubmenuContext;
    globalShowSuffixOnHover = showSuffixOnHover;
    const _isDisabled = isDisabled || isParentDisabled;
    const isOptionSelected = selectedOptionKey === key;
    const selectedTabClasses = cx("absolute top-0 left-0 h-full w-1 bg-[var(--border-active)]");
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
            setSliderSubemenuHeader(renderSliderSubmenuHeader(options, key, _isDisabled, isOptionSelected, theme, setRootNodeKey, setSliderSubemenuHeader, onBackClickCallback, rootKey, testId, undefined, sliderSubmenu));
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
        return React.createElement(DividerV2, null);
    else
        return (React.createElement(React.Fragment, null, title && (React.createElement("div", { id: key, className: tierZeroOptionClasses(_isDisabled, isOptionSelected, theme), onClick: handleSliderClick, onKeyDown: (e) => e.key === "Enter" && handleSliderClick(), "data-test-id": getTestId({
                testId,
                appendText: `sideNavigation-${isSliderSubmenu ? "submenu-" : ""}tier0-${key}`,
            }), "data-checked": isOptionSelected, tabIndex: 0 },
            isOptionSelected && React.createElement("div", { className: selectedTabClasses }),
            React.createElement("div", { className: cx("flex w-full min-w-0", !!subtext ? "items-start" : "items-center") },
                React.createElement(RenderTierZeroOption, { keyedOptions: options, optionKey: key, _isDisabled: _isDisabled, isMatchingTextEnabled: isMatchingTextEnabled, isOptionSelected: isOptionSelected, isSideNavExpandedCompletely: isSideNavExpandedCompletely, theme: theme, showSuffixOnHover: showSuffixOnHover, showCheckbox: showCheckbox, onCheckboxClick: onCheckboxClick, checkboxesState: checkboxesState, searchText: searchText, testId: testId, isSliderSubmenu: isSliderSubmenu, isCascadingOption: isCascadingOption })),
            isSliderSubmenu && children && children.length > 0 && (React.createElement(SiderSubmenuIcon, { direction: "right" }))))));
};
//# sourceMappingURL=TierZeroContainer.js.map
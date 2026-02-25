import React, { isValidElement, useContext, useEffect, useMemo, useState, } from "react";
import cx from "classnames";
import { ChevronDownOutlined, ChevronUpOutlined } from "@toddle-edu/ds-icons";
import { TierOneOption } from "./TierOneContainer";
import { checkIfInsideCascadingMenu, DividerV2, getTextWithMatchingText, renderAffixElement, shouldExpandAccordion, } from "./commonHelpers";
import { getTestId } from "../../Utils/commonHelpers";
import { Checkbox } from "../../deprecated/Checkbox";
import { IconButton } from "../../deprecated/Button";
import SliderSubmenuContext from "./context/SideNavigationSliderSubmenuContext";
import useTooltipVisibilityObserver from "../../hooks/useTooltipVisibilityObserver";
import { Tooltip } from "../../deprecated/Tooltip";
import _ from "lodash";
export const TierTwoOption = ({ option: { key, title, subtext = "", isDivider, prefix, suffix, listType, isDisabled, children = [], hasCheckbox, isExpanded = false, isSliderSubmenu, iconSize, role, }, selectedOptionKey, onClick, isParentDisabled = false, options, rootKey, showSuffixOnHover = false, testId, onCheckboxClick, checkboxesState, parentHasCheckbox, showCheckboxesForAll, isCascadingOption = false, isCollapsible = false, onAccordionClick, hasStickyHeaders = false, focusedOptionRef, cascadingOptionsContainerRef, setFocusedOptionIndex, }) => {
    const sliderSubmenuContext = useContext(SliderSubmenuContext);
    const { isMatchingTextEnabled, isSideNavExpandedCompletely, searchText, theme, setActiveItemKey, } = sliderSubmenuContext;
    const shouldExpandAccordionOnSelectedKeyChange = useMemo(() => shouldExpandAccordion(key, selectedOptionKey, options), [key, selectedOptionKey, options]);
    // Keeping isExpanded on mount itself, if needed on consecutive renders
    // devs will have to use onAccordionClick
    const [isAccordionOpen, setIsAccordionOpen] = useState(() => {
        if (_.isFunction(onAccordionClick)) {
            return isExpanded;
        }
        return isExpanded || shouldExpandAccordionOnSelectedKeyChange;
    });
    // Based on selectedOptionKey, the Expanded state would be decided,
    // else previous state of accordion would be taken.
    useEffect(() => {
        setIsAccordionOpen((prevState) => {
            if (_.isFunction(onAccordionClick) || isCascadingOption)
                return isExpanded;
            return shouldExpandAccordionOnSelectedKeyChange || prevState;
        });
    }, [
        isExpanded,
        onAccordionClick,
        selectedOptionKey,
        shouldExpandAccordionOnSelectedKeyChange,
        isCascadingOption,
    ]);
    useEffect(() => {
        var _a;
        if ((focusedOptionRef === null || focusedOptionRef === void 0 ? void 0 : focusedOptionRef.current) &&
            (cascadingOptionsContainerRef === null || cascadingOptionsContainerRef === void 0 ? void 0 : cascadingOptionsContainerRef.current) &&
            isCascadingOption) {
            const focusableListItemOptions = (_a = cascadingOptionsContainerRef.current) === null || _a === void 0 ? void 0 : _a.querySelectorAll("div[tabindex='-1']");
            const newFocusableElements = Array.from(focusableListItemOptions !== null && focusableListItemOptions !== void 0 ? focusableListItemOptions : []);
            focusedOptionRef.current.length = 0;
            focusedOptionRef.current.push(...newFocusableElements);
        }
    }, [isAccordionOpen, cascadingOptionsContainerRef, focusedOptionRef]);
    const handleAccordionClick = (e) => {
        var _a;
        if (listType !== "accordion")
            return;
        e.stopPropagation();
        /**
         * Focusing the clicked accordion
         * and setting the focusedOptionIndex to the index of clicked accordion
         */
        if (listType === "accordion" && isCascadingOption) {
            const target = e.target;
            // Find the index of the element that matches the event's target
            const accordionIndex = (_a = focusedOptionRef === null || focusedOptionRef === void 0 ? void 0 : focusedOptionRef.current) === null || _a === void 0 ? void 0 : _a.findIndex((el) => el === null || el === void 0 ? void 0 : el.contains(target));
            setFocusedOptionIndex === null || setFocusedOptionIndex === void 0 ? void 0 : setFocusedOptionIndex((prev) => {
                if (accordionIndex !== undefined && accordionIndex !== -1) {
                    return accordionIndex;
                }
                return prev;
            });
        }
        if (_.isFunction(onAccordionClick)) {
            onAccordionClick(key);
            return;
        }
        const newAccordionState = !isAccordionOpen;
        setIsAccordionOpen(newAccordionState);
    };
    const tierTwoTitleRef = React.useRef(null);
    const tierTwoSubtitleRef = React.useRef(null);
    const isTitleTruncated = useTooltipVisibilityObserver({
        elementRef: tierTwoTitleRef,
        dependencies: [
            title,
            isAccordionOpen,
            options,
            isSideNavExpandedCompletely,
        ],
    });
    const isSubtitleTruncated = useTooltipVisibilityObserver({
        elementRef: tierTwoSubtitleRef,
        dependencies: [
            subtext,
            isAccordionOpen,
            options,
            isSideNavExpandedCompletely,
        ],
    });
    const _isDisabled = isDisabled || isParentDisabled;
    const shouldDisplayChevronInCollapsedState = isCollapsible
        ? isSideNavExpandedCompletely || !prefix
        : true;
    const hasValidSuffix = isValidElement(suffix);
    const shouldShowSuffix = isCollapsible
        ? hasValidSuffix && isSideNavExpandedCompletely
        : hasValidSuffix;
    const nonDisabledOptionBgColor = theme === "light"
        ? "hover:bg-surface-primary-hover"
        : "hover:bg-surface-secondary-hover";
    const stickyClasses = cx("sticky top-0 z-10", theme === "light"
        ? "bg-surface-primary-enabled"
        : "bg-surface-secondary-enabled");
    const tierTwoOptionClasses = cx("group/tier text-left w-full flex justify-between relative px-5 py-2 mb-1", "keyboard-focus-ring !outline-offset-[-1px]", subtext.length > 0 ? "items-start" : "items-center", hasStickyHeaders && stickyClasses, !_isDisabled
        ? listType === "accordion"
            ? cx("cursor-pointer", nonDisabledOptionBgColor)
            : ""
        : cx(listType === "accordion" ? "cursor-not-allowed" : "", "bg-surface-primary-disabled"));
    const tierTwoOptionTitleClasses = cx("text-label truncate", isDisabled ? "text-disabled" : "text-primary");
    const tierTwoOptionSubtextClasses = cx("text-body-s truncate", isDisabled ? "text-disabled" : "text-secondary", "max-w-full w-fit");
    const tierOneOptionsContainerClasses = cx({
        "accordion-closed": listType === "accordion" && !isAccordionOpen,
        "accordion-open": (listType === "accordion" && isAccordionOpen) || listType === "plain",
    });
    const tierTwoOptionSuffixClasses = cx(!!subtext ? "items-start" : "items-center", { "mx-2": shouldShowSuffix && listType === "accordion" }, !showSuffixOnHover
        ? "flex"
        : "hidden group-hover/tier:flex group-hover/tier:ml-2");
    const accordionSuffixWrapperClasses = cx("flex items-start");
    const optionCheckbox = checkboxesState === null || checkboxesState === void 0 ? void 0 : checkboxesState.find((option) => option.key === key);
    const showCheckbox = hasCheckbox === true ||
        (parentHasCheckbox && hasCheckbox !== false) ||
        (showCheckboxesForAll &&
            parentHasCheckbox !== false &&
            hasCheckbox !== false);
    const getTabIndex = () => {
        if (_isDisabled || listType !== "accordion")
            return;
        const isInsideCascadingMenu = checkIfInsideCascadingMenu(options, key);
        if (isInsideCascadingMenu)
            return -1;
        return 0;
    };
    const buildTestId = () => {
        const tabIndex = getTabIndex();
        if (tabIndex !== undefined) {
            let baseText = "sideNavigation";
            if (isCascadingOption) {
                baseText += "-cascade-option";
            }
            else if (isSliderSubmenu) {
                baseText += "-submenu";
            }
            const appendText = `${baseText}-tier2-${key}`;
            return getTestId({
                testId,
                appendText,
            });
        }
        return undefined;
    };
    // currently icon size control will be given only for cascadingOptions, restricting for main menu options
    const _iconSize = isCascadingOption ? iconSize : undefined;
    const getRole = () => {
        if (role)
            return role;
        if (!listType)
            return;
        if (listType === "accordion")
            return "group";
        return "link";
    };
    const getExpandedProps = () => {
        if (listType !== "accordion")
            return {};
        return {
            "aria-labelledby": key,
            "aria-expanded": isAccordionOpen,
        };
    };
    const labelId = useMemo(() => _.uniqueId("tier-two-label-"), []);
    if (isDivider)
        return React.createElement(DividerV2, null);
    else
        return (React.createElement(React.Fragment, null,
            title && (React.createElement("div", Object.assign({ id: key, key: key, className: tierTwoOptionClasses, onKeyDown: (e) => {
                    if (e.key === "Enter") {
                        e.preventDefault();
                        handleAccordionClick(e);
                    }
                }, onClick: (e) => !_isDisabled && handleAccordionClick(e), onFocus: (e) => {
                    setActiveItemKey(key);
                    e.stopPropagation();
                }, "data-test-id": buildTestId(), tabIndex: getTabIndex(), role: getRole() }, getExpandedProps()),
                React.createElement("div", { className: cx("flex w-full min-w-0", !!subtext ? "items-start" : "items-center") },
                    showCheckbox && (React.createElement("div", { className: "flex mr-2" },
                        React.createElement(Checkbox, { dsVersion: "2.0", shouldStopPropagation: true, isChecked: optionCheckbox === null || optionCheckbox === void 0 ? void 0 : optionCheckbox.isChecked, isIndeterminate: optionCheckbox === null || optionCheckbox === void 0 ? void 0 : optionCheckbox.isIndeterminate, onChange: () => {
                                if (onCheckboxClick)
                                    onCheckboxClick(key);
                            }, disabled: isDisabled, testId: buildTestId(), "aria-labelledby": labelId }))),
                    prefix && (React.createElement("div", { className: "flex mr-2" }, renderAffixElement(prefix, _isDisabled, _iconSize))),
                    React.createElement("div", { className: cx("w-full flex justify-between min-w-0", !!subtext ? "items-start" : "items-center") },
                        title && (React.createElement("div", { className: "flex flex-col min-w-0" },
                            React.createElement(Tooltip, { dsVersion: "2.0", tooltip: title, visible: isTitleTruncated, placement: "bottomLeft", align: { offset: [0, -4] } },
                                React.createElement("div", { dir: "auto", className: tierTwoOptionTitleClasses, ref: tierTwoTitleRef, id: labelId }, getTextWithMatchingText(isMatchingTextEnabled, title, searchText))),
                            subtext && (React.createElement(Tooltip, { dsVersion: "2.0", tooltip: subtext, visible: isSubtitleTruncated, placement: "bottomLeft", align: { offset: [0, -4] } },
                                React.createElement("div", { dir: "auto", className: tierTwoOptionSubtextClasses, ref: tierTwoSubtitleRef }, subtext))))),
                        React.createElement("div", { className: accordionSuffixWrapperClasses },
                            shouldShowSuffix && (React.createElement("div", { onClick: (e) => e.stopPropagation(), className: tierTwoOptionSuffixClasses }, renderAffixElement(suffix, _isDisabled))),
                            listType === "accordion" &&
                                shouldDisplayChevronInCollapsedState && (React.createElement("div", { className: "flex items-center justify-center p-0.5 w-5 h-5" },
                                React.createElement(IconButton, { icon: isAccordionOpen ? (React.createElement(ChevronUpOutlined, null)) : (React.createElement(ChevronDownOutlined, null)), dsVersion: "2.0", size: "small", isCompact: true, variant: "neutral", type: "plain", tabIndex: -1, disabled: _isDisabled, "aria-hidden": true })))))))),
            React.createElement("div", { "aria-hidden": listType === "accordion" && !isAccordionOpen, className: tierOneOptionsContainerClasses }, children.map((tierOneOptionKey) => (React.createElement(TierOneOption, { key: tierOneOptionKey, option: options[tierOneOptionKey], selectedOptionKey: selectedOptionKey, onClick: onClick, isParentDisabled: _isDisabled, options: options, rootKey: rootKey, testId: testId, showSuffixOnHover: showSuffixOnHover, onCheckboxClick: onCheckboxClick, checkboxesState: checkboxesState, showCheckboxesForAll: showCheckboxesForAll, isParentExpanded: listType !== "accordion" ? true : isAccordionOpen, isCascadingOption: isCascadingOption, theme: theme, focusedOptionRef: focusedOptionRef, setFocusedOptionIndex: setFocusedOptionIndex }))))));
};
//# sourceMappingURL=TierTwoContainer.js.map
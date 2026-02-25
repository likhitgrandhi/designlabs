import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import cx from "classnames";
import { CascadingMenu, } from "./SideNavigation";
import { ChevronDownOutlined, ChevronRightOutlined, ChevronUpOutlined, RightArrowCircleOutlined, } from "@toddle-edu/ds-icons";
import { TierZeroOption, renderSliderSubmenuHeader } from "./TierZeroContainer";
import { DividerV2, checkIfInsideCascadingMenu, findIfActiveItemIsChild, getTextWithMatchingText, opacityAnimationClasses, renderAffixElement, toggleCascadingMenuOnClick, shouldExpandAccordion, } from "./commonHelpers";
import { getTestId } from "../../Utils/commonHelpers";
import { Checkbox } from "../../deprecated/Checkbox";
import SliderSubmenuContext from "./context/SideNavigationSliderSubmenuContext";
import { IconButton } from "../../deprecated/Button";
import { Tooltip } from "../../deprecated/Tooltip";
import { Badge } from "../../deprecated/Badge";
import useTooltipVisibilityObserver from "../../hooks/useTooltipVisibilityObserver";
import { useKeyboardShortcutsContext } from "../../Utils/KeyboardShortcutsContext";
import _, { noop } from "lodash";
export const TierOneOption = ({ option: { key, title, subtext, isDivider, isArchived, prefix, suffix, listType, isDisabled, children = [], hasCheckbox, isExpanded = false, isSliderSubmenu = false, isCascadingMenu = false, showSearchInputInCascadingMenu = false, cascadingMenuSearchPlaceholder = "Search...", onSearchTextChange = noop, shortcut, iconSize, role, }, selectedOptionKey, onClick, isParentDisabled = false, isCascadingOption = false, isParentExpanded = true, options, rootKey, showSuffixOnHover = false, testId, onCheckboxClick, checkboxesState, parentHasCheckbox, showCheckboxesForAll, isCollapsible = false, triggerCascadingMenuOnClick = false, onAccordionClick, focusedOptionRef, cascadingOptionsContainerRef, setFocusedOptionIndex, }) => {
    const [isCascadingMenuOpen, setIsCascadingMenuOpen] = useState(false);
    const tierOneOptionRef = useRef(null);
    const _isDisabled = isDisabled || isParentDisabled;
    const cascadingMenuTimeoutRef = useRef(null);
    const tierOneTitleRef = useRef(null);
    const tierOneSubTitleRef = useRef(null);
    const sliderSubmenuContext = useContext(SliderSubmenuContext);
    const { sideNavigationListRef, setSliderSubemenuHeader, setRootNodeKey, onBackClickCallback, isMatchingTextEnabled, isSideNavExpandedCompletely, setActiveItemKey, searchText, theme, } = sliderSubmenuContext;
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
            if (_.isFunction(onAccordionClick))
                return isExpanded;
            return shouldExpandAccordionOnSelectedKeyChange || prevState;
        });
    }, [
        isExpanded,
        onAccordionClick,
        selectedOptionKey,
        shouldExpandAccordionOnSelectedKeyChange,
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
    const showTitleTooltip = useTooltipVisibilityObserver({
        elementRef: tierOneTitleRef,
        dependencies: [title, isCascadingMenuOpen, isSideNavExpandedCompletely],
    });
    const showSubTitleTooltip = useTooltipVisibilityObserver({
        elementRef: tierOneSubTitleRef,
        dependencies: [subtext, isCascadingMenuOpen, isSideNavExpandedCompletely],
    });
    useEffect(() => {
        if (triggerCascadingMenuOnClick) {
            document.addEventListener("click", (e) => {
                toggleCascadingMenuOnClick(tierOneOptionRef, e.target, setIsCascadingMenuOpen);
            });
            return () => {
                document.removeEventListener("click", (e) => {
                    toggleCascadingMenuOnClick(tierOneOptionRef, e.target, setIsCascadingMenuOpen);
                });
            };
        }
    }, []);
    const isOptionSelected = (() => {
        if (selectedOptionKey === key)
            return true;
        if (isCascadingMenu && selectedOptionKey && selectedOptionKey.length > 0) {
            return findIfActiveItemIsChild(selectedOptionKey, children, options);
        }
        return false;
    })();
    useEffect(() => {
        var _a, _b;
        if (isOptionSelected && !isCascadingMenu) {
            const optionsList = sideNavigationListRef === null || sideNavigationListRef === void 0 ? void 0 : sideNavigationListRef.current;
            if (!optionsList)
                return;
            const optionsListRect = optionsList.getBoundingClientRect();
            const optionRect = (_a = tierOneOptionRef.current) === null || _a === void 0 ? void 0 : _a.getBoundingClientRect();
            if (!optionRect)
                return;
            const isOptionVisible = optionRect.top >= optionsListRect.top &&
                optionRect.bottom <= optionsListRect.bottom;
            if (!isOptionVisible) {
                (_b = tierOneOptionRef.current) === null || _b === void 0 ? void 0 : _b.scrollIntoView({
                    block: "center",
                });
            }
        }
    }, [isOptionSelected, selectedOptionKey]);
    const itemType = (() => {
        if (listType === "accordion")
            return "tier1-group";
        if (listType === "plain")
            return "tier1-heading";
        return "tier1-option";
    })();
    const archivedOptionClasses = (() => {
        if (!isArchived)
            return "";
        return isOptionSelected
            ? "archived-active-v2"
            : "archived-v2 hover:archived-hover-v2";
    })();
    const isGroupOptionAndSelected = isOptionSelected && itemType === "tier1-option";
    const tierOneContainerClasses = () => {
        if (itemType === "tier1-heading")
            return {};
        const defaultStateBgColour = theme === "light"
            ? "bg-surface-primary-enabled"
            : "bg-surface-secondary-enabled";
        const selectedOptionBgColour = theme === "light"
            ? "bg-surface-primary-active"
            : "bg-surface-secondary-active";
        const lightThemeHoverAndDisabledBgColour = cx(_isDisabled && !isOptionSelected
            ? "bg-surface-primary-disabled"
            : "hover:bg-surface-primary-hover", isGroupOptionAndSelected && "bg-surface-primary-active");
        const darkThemeHoverAndDisabledBgColour = cx(_isDisabled && "bg-surface-primary-disabled", isGroupOptionAndSelected && "bg-surface-secondary-active", !_isDisabled &&
            !isOptionSelected &&
            !isGroupOptionAndSelected &&
            "hover:bg-surface-secondary-hover");
        return cx(isOptionSelected || (isCascadingMenu && isCascadingMenuOpen)
            ? selectedOptionBgColour
            : !_isDisabled && defaultStateBgColour, !_isDisabled ? "cursor-pointer" : "cursor-not-allowed", theme === "light"
            ? lightThemeHoverAndDisabledBgColour
            : darkThemeHoverAndDisabledBgColour);
    };
    const tierOneOptionClasses = cx("group/tier flex justify-between pl-4 pr-5 py-2 mb-1", "border-l-4", isOptionSelected ? "border-active" : "border-transparent", !!subtext ? "items-start" : "items-center", tierOneContainerClasses(), "keyboard-focus-ring !outline-offset-[-1px]", archivedOptionClasses);
    const tierOneTitleAndSubtitleClasses = cx("w-full", "flex justify-between min-w-0", subtext ? "items-start" : "items-center", isCollapsible && "truncate");
    const tierOneOptionTitleClasses = cx("truncate", searchText && isMatchingTextEnabled ? "text-label" : "text-body", _isDisabled ? "text-disabled" : "text-primary", isCollapsible && opacityAnimationClasses);
    const tierOneOptionSubtextClasses = cx("text-body-s truncate", _isDisabled ? "text-disabled" : "text-secondary", isCollapsible && opacityAnimationClasses);
    const tierOneOptionsContainerClasses = cx({
        "accordion-closed": listType === "accordion" && !isAccordionOpen,
        "accordion-open": (listType === "accordion" && isAccordionOpen) || listType === "plain",
    });
    const tierOneOptionSuffixClasses = cx("items-start", !showSuffixOnHover
        ? "flex ml-2"
        : "hidden group-hover/tier:flex group-hover/tier:ml-2", isCollapsible && opacityAnimationClasses);
    const optionCheckbox = checkboxesState === null || checkboxesState === void 0 ? void 0 : checkboxesState.find((option) => option.key === key);
    // show checkbox if hasCheckbox for option is true
    // show checkbox if hasCheckbox for option is not false and parent has checkbox)
    // show checkbox if showCheckboxesForAll is true and for parent and option checkbox is not false
    const showCheckbox = hasCheckbox === true ||
        (parentHasCheckbox && hasCheckbox !== false) ||
        (showCheckboxesForAll &&
            parentHasCheckbox !== false &&
            hasCheckbox !== false);
    const handleSliderClick = () => {
        if (isSliderSubmenu) {
            setRootNodeKey(key);
            setSliderSubemenuHeader(renderSliderSubmenuHeader(options, key, _isDisabled, isOptionSelected, theme, setRootNodeKey, setSliderSubemenuHeader, onBackClickCallback, rootKey, testId));
            onClick === null || onClick === void 0 ? void 0 : onClick(key);
        }
        else
            !_isDisabled && onClick && onClick(key);
    };
    const getTabIndex = () => {
        if (_isDisabled || isParentDisabled || !isParentExpanded)
            return;
        const isInsideCascadingMenu = checkIfInsideCascadingMenu(options, key);
        if (isInsideCascadingMenu)
            return -1;
        return 0;
    };
    const { areShortcutsEnabled } = useKeyboardShortcutsContext();
    const areShortcutEnabledLocal = areShortcutsEnabled && shortcut;
    const suffixIcon = isCascadingMenu ? (React.createElement(ChevronRightOutlined, { variant: "subtle" })) : (suffix);
    const labelId = useMemo(() => _.uniqueId("tier-one-label-"), []);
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
            const appendText = `${baseText}-tier1-${key}`;
            return getTestId({
                testId,
                appendText,
            });
        }
        return undefined;
    };
    const shouldDisplayChevronInCollapsedState = isCollapsible
        ? isSideNavExpandedCompletely || !prefix
        : true;
    // currently icon size control will be given only for cascadingOptions, restricting for main menu options
    const _iconSize = isCascadingOption ? iconSize : undefined;
    const getRole = () => {
        if (role)
            return role;
        if (itemType === "tier1-heading")
            return "heading";
        if (itemType === "tier1-group")
            return "group";
        return isCascadingMenu || isSliderSubmenu ? "button" : "link";
    };
    const getSubMenuAriaProps = () => {
        if (!isCascadingMenu && !isSliderSubmenu)
            return;
        return {
            "aria-haspopup": true,
            "aria-expanded": isCascadingMenuOpen || isSliderSubmenu,
        };
    };
    if (isDivider)
        return React.createElement(DividerV2, null);
    else
        return (React.createElement(React.Fragment, null,
            title && (React.createElement("div", Object.assign({ role: getRole(), id: key, key: key, className: tierOneOptionClasses, ref: tierOneOptionRef, onMouseDown: (e) => {
                    if (isCascadingMenu) {
                        if (!triggerCascadingMenuOnClick) {
                            e.stopPropagation();
                            e.preventDefault();
                            return;
                        }
                    }
                }, onClick: (e) => {
                    if (_isDisabled)
                        return;
                    if (itemType === "tier1-heading")
                        return;
                    if (isCascadingMenu) {
                        if (!triggerCascadingMenuOnClick) {
                            e.stopPropagation();
                            e.preventDefault();
                            return;
                        }
                        setIsCascadingMenuOpen(!isCascadingMenuOpen);
                        return;
                    }
                    if (itemType === "tier1-option") {
                        handleSliderClick();
                    }
                    else {
                        handleAccordionClick(e);
                    }
                }, onFocus: (e) => {
                    setActiveItemKey(key);
                    // event travels up the DOM tree to the parent
                    // which will be tier 1 option if it's a cascading menu
                    // stop the propagation here to prevent the parent from
                    // setting the active key as itself
                    e.stopPropagation();
                }, onKeyDown: (e) => {
                    var _a;
                    if (e.key !== "Enter")
                        return;
                    if (itemType === "tier1-heading")
                        return;
                    if (isCascadingMenu) {
                        (_a = tierOneOptionRef.current) === null || _a === void 0 ? void 0 : _a.focus();
                        setIsCascadingMenuOpen(!isCascadingMenuOpen);
                        return;
                    }
                    if (itemType === "tier1-option") {
                        handleSliderClick();
                    }
                    else {
                        handleAccordionClick(e);
                    }
                }, onMouseEnter: () => {
                    if (triggerCascadingMenuOnClick)
                        return;
                    isCascadingMenu && setActiveItemKey(key);
                    if (cascadingMenuTimeoutRef.current) {
                        clearTimeout(cascadingMenuTimeoutRef.current);
                    }
                    cascadingMenuTimeoutRef.current = window.setTimeout(() => {
                        setIsCascadingMenuOpen(true);
                    }, 200);
                }, onMouseLeave: () => {
                    if (triggerCascadingMenuOnClick)
                        return;
                    if (cascadingMenuTimeoutRef.current) {
                        clearTimeout(cascadingMenuTimeoutRef.current);
                    }
                    cascadingMenuTimeoutRef.current = window.setTimeout(() => {
                        setIsCascadingMenuOpen(false);
                    }, 200);
                }, "data-test-id": buildTestId(), tabIndex: getTabIndex() }, getSubMenuAriaProps()),
                React.createElement("div", { className: `flex w-full ${subtext ? "items-start" : "items-center"}` },
                    showCheckbox && (React.createElement("div", { className: "flex mr-2" },
                        React.createElement(Checkbox, { dsVersion: "2.0", shouldStopPropagation: true, isChecked: optionCheckbox === null || optionCheckbox === void 0 ? void 0 : optionCheckbox.isChecked, isIndeterminate: optionCheckbox === null || optionCheckbox === void 0 ? void 0 : optionCheckbox.isIndeterminate, onChange: () => {
                                if (onCheckboxClick)
                                    onCheckboxClick(key);
                            }, disabled: isDisabled, "aria-labelledby": labelId, testId: buildTestId() }))),
                    prefix && (React.createElement("div", { className: "flex mr-2" }, renderAffixElement(prefix, _isDisabled, _iconSize))),
                    React.createElement("div", { className: tierOneTitleAndSubtitleClasses },
                        title && (React.createElement("div", { className: "flex flex-col min-w-0" },
                            React.createElement(Tooltip, { dsVersion: "2.0", tooltip: title, placement: "bottomLeft", visible: showTitleTooltip, overlayInnerStyle: { maxWidth: "280px" }, align: { offset: [0, -4] } },
                                React.createElement("div", { dir: "auto", ref: tierOneTitleRef, className: tierOneOptionTitleClasses, style: {
                                        transition: "opacity 0.16s cubic-bezier(1,0,1,.64)",
                                    }, id: labelId }, getTextWithMatchingText(isMatchingTextEnabled, title, searchText))),
                            subtext && (React.createElement(Tooltip, { dsVersion: "2.0", tooltip: subtext, placement: "bottomLeft", visible: showSubTitleTooltip, overlayInnerStyle: { maxWidth: "280px" }, align: { offset: [0, -4] } },
                                React.createElement("div", { dir: "auto", className: tierOneOptionSubtextClasses, ref: tierOneSubTitleRef, style: {
                                        transition: "opacity 0.16s cubic-bezier(1,0,1,.64)",
                                    } }, subtext))))),
                        (suffix || isCascadingMenu) && !areShortcutEnabledLocal && (React.createElement("div", { onClick: (e) => !isCascadingMenu && e.stopPropagation(), onFocus: (e) => {
                                setActiveItemKey(key);
                                e.stopPropagation();
                            }, className: tierOneOptionSuffixClasses, style: {
                                transition: "opacity 0.16s cubic-bezier(1,0,1,.64)",
                            } }, renderAffixElement(suffixIcon, _isDisabled))),
                        areShortcutEnabledLocal ? (React.createElement("div", { className: "items-start flex ml-2" },
                            React.createElement(Badge, { value: shortcut === null || shortcut === void 0 ? void 0 : shortcut.label, type: "shortcut", dsVersion: "2.0", shape: "square" }))) : null,
                        listType === "accordion" &&
                            shouldDisplayChevronInCollapsedState && (React.createElement("div", { className: "flex items-center justify-center p-0.5 w-5 h-5" },
                            React.createElement(IconButton, { icon: isAccordionOpen ? (React.createElement(ChevronUpOutlined, null)) : (React.createElement(ChevronDownOutlined, null)), dsVersion: "2.0", size: "small", isCompact: true, variant: "neutral", type: "plain", tabIndex: -1, disabled: _isDisabled, "aria-hidden": true }))),
                        isSliderSubmenu && children && children.length > 0 && (React.createElement("div", { className: "flex flex-shrink-0 ml-2 p-0.5" },
                            React.createElement(RightArrowCircleOutlined, { size: "xxx-small" }))))),
                !isSliderSubmenu &&
                    isCascadingMenu &&
                    createPortal(React.createElement(CascadingMenu, { rootChildren: children, isCascadingMenuOpen: isCascadingMenuOpen, showSearchInput: showSearchInputInCascadingMenu, searchInputPlaceholder: cascadingMenuSearchPlaceholder, options: options, rootKey: rootKey, selectedOptionKey: selectedOptionKey, onClick: onClick, positionOffset: [0, -7], setIsCascadingMenuOpen: setIsCascadingMenuOpen, triggerContainerRef: tierOneOptionRef, onSearchTextChange: onSearchTextChange, testId: testId }), document.body))),
            listType === "slider-header" && (React.createElement("div", { className: tierOneOptionsContainerClasses }, children.map((tierOneOptionKey) => (React.createElement(TierZeroOption, { key: tierOneOptionKey, option: options[tierOneOptionKey], selectedOptionKey: selectedOptionKey, onClick: onClick, isParentDisabled: _isDisabled, options: options, rootKey: rootKey, testId: testId, showSuffixOnHover: showSuffixOnHover, parentHasCheckbox: showCheckbox, onCheckboxClick: onCheckboxClick, checkboxesState: checkboxesState, showCheckboxesForAll: showCheckboxesForAll, isCascadingOption: isCascadingOption, theme: theme }))))),
            !isSliderSubmenu && !isCascadingMenu && !!listType && (React.createElement("div", { "aria-hidden": listType === "accordion" && !isAccordionOpen, className: tierOneOptionsContainerClasses }, children.map((tierOneOptionKey) => (React.createElement(TierZeroOption, { key: tierOneOptionKey, option: options[tierOneOptionKey], selectedOptionKey: selectedOptionKey, onClick: onClick, isParentDisabled: _isDisabled, options: options, rootKey: rootKey, testId: testId, showSuffixOnHover: showSuffixOnHover, parentHasCheckbox: showCheckbox, onCheckboxClick: onCheckboxClick, checkboxesState: checkboxesState, showCheckboxesForAll: showCheckboxesForAll, theme: theme, isCascadingOption: isCascadingOption })))))));
};
//# sourceMappingURL=TierOneContainer.js.map
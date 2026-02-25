import React, { useState, useEffect, useRef, forwardRef, isValidElement, useContext, useLayoutEffect, useMemo, } from "react";
import { createPortal } from "react-dom";
import cx from "classnames";
import { noop, getTestId, fallbackPressedKey, SHORTCUTS_SUPPORTED, ADD_DEFAULT_SHORTCUTS, } from "../../Utils/commonHelpers";
import SliderSubmenuContext from "./context/SideNavigationSliderSubmenuContext";
import { TierTwoOption } from "./TierTwoContainer";
import { TierOneOption } from "./TierOneContainer";
import { renderSliderSubmenuHeader } from "./TierZeroContainer";
import { findIfActiveItemIsChild, getParentOptionKey, opacityAnimationClasses, renderAffixElement, toggleCascadingMenuOnClick, getShortcutSupportStatus, getShouldAddDefaultShortcutsStatus, getOptionsWithDefaultShortcuts, findOptionFromShortcut, addCascadingMenuFieldToRootOption, areOptionsEmpty, } from "./commonHelpers";
import _ from "lodash";
import _first from "lodash/first";
import gsap from "gsap";
import { SearchInput } from "../../deprecated/SearchInput";
import { Checkbox } from "../../deprecated/Checkbox";
import { Divider } from "../Divider";
import { Tooltip } from "../../deprecated/Tooltip";
import useKeyboardShortcuts from "../../hooks/useKeyboardShortcuts";
import { useKeyboardShortcutsContext } from "../../Utils/KeyboardShortcutsContext";
import useTooltipVisibilityObserver from "../../hooks/useTooltipVisibilityObserver";
import { ChevronRightOutlined, SearchOutlined } from "@toddle-edu/ds-icons";
import composeRefs from "@seznam/compose-react-refs";
const SIDE_NAVIGATION_WIDTH = 240;
const CASCADING_MENU_BOTTOM_OFFSET = 8;
const NAVIGATION_KEYS = ["ArrowDown", "ArrowUp", "Enter", "Escape", "Tab"];
const CascadingMenuOption = ({ option, selectedOptionKey, onClick, options, rootKey, showSuffixOnHover = false, testId, focusedOptionRef, cascadingOptionsContainerRef, setFocusedOptionIndex, }) => {
    var _a;
    const tier = (_a = option.tier) !== null && _a !== void 0 ? _a : 1;
    switch (tier) {
        case 2:
            return (React.createElement(TierTwoOption, { option: options[option.key], onClick: onClick, options: options, rootKey: rootKey, showSuffixOnHover: showSuffixOnHover, testId: testId, selectedOptionKey: selectedOptionKey, isCascadingOption: true, focusedOptionRef: focusedOptionRef, cascadingOptionsContainerRef: cascadingOptionsContainerRef, setFocusedOptionIndex: setFocusedOptionIndex }));
        default:
            return (React.createElement(TierOneOption, { option: options[option.key], onClick: onClick, options: options, rootKey: rootKey, showSuffixOnHover: showSuffixOnHover, testId: testId, selectedOptionKey: selectedOptionKey, isCascadingOption: true, focusedOptionRef: focusedOptionRef, cascadingOptionsContainerRef: cascadingOptionsContainerRef, setFocusedOptionIndex: setFocusedOptionIndex }));
    }
};
export const CascadingMenu = ({ rootChildren, isCascadingMenuOpen, loader, noResultLabel, showSearchInput, searchInputPlaceholder, options, positionOffset = [0, 0], rootKey, selectedOptionKey, style = {}, setIsCascadingMenuOpen, triggerContainerRef, onClick, onSearchTextChange, cascadingMenuWidth, testId, }) => {
    const cascadingMenuContainerRef = useRef(null);
    const cascadingOptionsContainerRef = useRef(null);
    const [translate, setTranslate] = useState({
        x: -9999,
        y: -9999,
    });
    const [focusedOptionIndex, setFocusedOptionIndex] = useState(-1);
    const focusableOptions = useRef([]);
    const searchInputRef = useRef(null);
    const CascadingMenuContext = useContext(SliderSubmenuContext);
    const { activeItemKey, setHasAnActiveCascadingMenu, isSideNavCollapsed, sideNavigationRef, theme = "light", } = CascadingMenuContext;
    const cascadingMenuContainerClasses = cx("cascading-menu-container", "absolute top-0", !isCascadingMenuOpen && "hidden");
    const cascadingMenuClasses = cx("ml-2 pt-1.5 pb-0.5", 
    // 328px because 320px is actual max width while 8px is space between the menu and the trigger
    "border-1 border-secondary rounded-2 w-fit max-w-[328px] min-w-[168px]", theme === "light"
        ? "bg-surface-primary-enabled"
        : "bg-surface-secondary-enabled");
    const cascadingOptionsContainerClasses = cx("overflow-y-auto");
    useEffect(() => {
        setHasAnActiveCascadingMenu(isCascadingMenuOpen);
    }, [isCascadingMenuOpen]);
    useEffect(() => {
        var _a;
        if (!isCascadingMenuOpen)
            return;
        const focusableListItemOptions = (_a = cascadingOptionsContainerRef.current) === null || _a === void 0 ? void 0 : _a.querySelectorAll("div[tabindex='-1']");
        focusableOptions.current = Array.from(focusableListItemOptions !== null && focusableListItemOptions !== void 0 ? focusableListItemOptions : []);
    }, [isCascadingMenuOpen, rootChildren]);
    useEffect(() => {
        if (!isCascadingMenuOpen)
            return;
        setFocusedOptionIndex((prev) => {
            var _a, _b, _c;
            if (showSearchInput) {
                (_b = (_a = cascadingMenuContainerRef.current) === null || _a === void 0 ? void 0 : _a.querySelector("input")) === null || _b === void 0 ? void 0 : _b.focus();
                return prev;
            }
            if (focusableOptions.current.length === 0)
                return -1;
            (_c = focusableOptions.current[0]) === null || _c === void 0 ? void 0 : _c.focus();
            return 0;
        });
    }, [isCascadingMenuOpen, rootChildren]);
    useEffect(() => {
        if (focusedOptionIndex === -1) {
            return;
        }
        const focusedOption = focusableOptions.current[focusedOptionIndex];
        focusedOption === null || focusedOption === void 0 ? void 0 : focusedOption.focus();
    }, [isCascadingMenuOpen, focusedOptionIndex]);
    useLayoutEffect(() => {
        if (!triggerContainerRef.current)
            return;
        if (!(sideNavigationRef === null || sideNavigationRef === void 0 ? void 0 : sideNavigationRef.current))
            return;
        if (!cascadingMenuContainerRef.current)
            return;
        const triggerElementRect = triggerContainerRef.current.getBoundingClientRect();
        const sideNavigationRect = sideNavigationRef.current.getBoundingClientRect();
        const cascadingMenuRect = cascadingMenuContainerRef.current.getBoundingClientRect();
        const { x, y } = triggerElementRect;
        const { width, height } = cascadingMenuRect;
        const { width: sideNavWidth } = sideNavigationRect;
        const left = sideNavWidth;
        const top = y - 4; // cascading menu should be 4px above the trigger
        setTranslate({
            x: left,
            y: top,
        });
        // check if the menu overflows the viewport
        // if it does, reposition it to fit within the viewport
        if (x + width > window.innerWidth) {
            setTranslate((prev) => (Object.assign(Object.assign({}, prev), { x: window.innerWidth - width })));
        }
        // menu should have 8px of gap between itself and viewport bottom
        if (y + height > window.innerHeight - CASCADING_MENU_BOTTOM_OFFSET) {
            setTranslate((prev) => (Object.assign(Object.assign({}, prev), { y: window.innerHeight - height - CASCADING_MENU_BOTTOM_OFFSET })));
        }
    }, [isCascadingMenuOpen, options, sideNavigationRef]);
    useLayoutEffect(() => {
        if (isCascadingMenuOpen &&
            !findIfActiveItemIsChild(activeItemKey, rootChildren, options)) {
            setIsCascadingMenuOpen(false);
        }
    }, [activeItemKey]);
    useEffect(() => {
        setIsCascadingMenuOpen((prev) => {
            if (isSideNavCollapsed)
                return false;
            return prev;
        });
    }, [isSideNavCollapsed]);
    const noResultLabelClasses = `pt-3 pb-4 px-4 text-textSubtle flex justify-center text-label`;
    const renderLoaderOrNoResultLabel = () => {
        if (isValidElement(loader)) {
            return loader;
        }
        const noResultsFound = (rootChildren === null || rootChildren === void 0 ? void 0 : rootChildren.length) === 0;
        if (noResultsFound) {
            return React.createElement("div", { className: noResultLabelClasses }, noResultLabel);
        }
        return null;
    };
    const handleKeyNavigation = (e) => {
        if (!NAVIGATION_KEYS.includes(e.key))
            return;
        setIsCascadingMenuOpen((isMenuOpen) => {
            var _a;
            if (e.key === "Escape" || (e.key === "Tab" && !e.shiftKey)) {
                e.preventDefault();
                (_a = triggerContainerRef.current) === null || _a === void 0 ? void 0 : _a.focus();
                return false;
            }
            return isMenuOpen;
        });
        setFocusedOptionIndex((prev) => {
            var _a, _b, _c;
            switch (e.key) {
                case "ArrowDown":
                    e.preventDefault();
                    return (prev + 1) % focusableOptions.current.length;
                case "ArrowUp":
                    e.preventDefault();
                    return ((prev - 1 + focusableOptions.current.length) %
                        focusableOptions.current.length);
                case "Tab":
                    if (e.shiftKey && showSearchInput) {
                        e.preventDefault();
                        e.stopPropagation();
                        (_a = searchInputRef.current) === null || _a === void 0 ? void 0 : _a.focus();
                        return prev;
                    }
                    e.preventDefault();
                    (_b = triggerContainerRef.current) === null || _b === void 0 ? void 0 : _b.focus();
                    return -1;
                default:
                    e.preventDefault();
                    (_c = triggerContainerRef.current) === null || _c === void 0 ? void 0 : _c.focus();
                    return prev;
            }
        });
    };
    const handleSearchKeyDown = (e) => {
        const isEscapeOrShiftTabKey = e.key === "Escape" || (e.key === "Tab" && e.shiftKey);
        setIsCascadingMenuOpen((isMenuOpen) => {
            var _a;
            if (isEscapeOrShiftTabKey) {
                e.preventDefault();
                (_a = triggerContainerRef.current) === null || _a === void 0 ? void 0 : _a.focus();
                return false;
            }
            return isMenuOpen;
        });
        // pressing escape and shift + tab should close the cascading menu
        if (isEscapeOrShiftTabKey) {
            return;
        }
        if (e.key !== "Tab")
            return;
        setFocusedOptionIndex(() => {
            var _a;
            e.preventDefault();
            e.stopPropagation();
            (_a = focusableOptions.current[0]) === null || _a === void 0 ? void 0 : _a.focus();
            return 0;
        });
    };
    return (React.createElement("div", { className: cascadingMenuContainerClasses, ref: cascadingMenuContainerRef, 
        // TODO: move the translate to tailwind
        style: {
            transform: `translate(${translate.x}px, ${translate.y}px)`,
            zIndex: 1050,
        }, onClick: (e) => {
            e.stopPropagation();
            setIsCascadingMenuOpen(false);
        } },
        React.createElement("div", { className: cascadingMenuClasses, 
            // TODO: add new colour tokens for shadow
            style: {
                boxShadow: "0px 7px 14px 0px #002E3926",
                width: cascadingMenuWidth,
            } },
            showSearchInput && (React.createElement("div", { onClick: (e) => {
                    var _a;
                    e.stopPropagation();
                    (_a = searchInputRef.current) === null || _a === void 0 ? void 0 : _a.focus();
                }, onFocus: (e) => e.stopPropagation(), className: "search-input-item-container", tabIndex: -1 },
                React.createElement(SearchInput, { dsVersion: "2.0", isDropdownSearch: true, placeholder: searchInputPlaceholder, size: "medium", ref: searchInputRef, 
                    // ignoring the next line because SearchInput does not have onFocus prop
                    // but the input element inside it does
                    // @ts-ignore
                    onFocus: (e) => {
                        e.stopPropagation();
                    }, onChange: onSearchTextChange, onKeyDown: handleSearchKeyDown, "aria-label": "Search in menu", testId: getTestId({
                        testId,
                        appendText: "sideNavigation-cascadingMenu",
                    }) }),
                React.createElement(Divider, null))),
            React.createElement("div", { className: cascadingOptionsContainerClasses, style: Object.assign(Object.assign({}, style), { overflowAnchor: "none" }), ref: cascadingOptionsContainerRef, tabIndex: -1, onKeyDown: handleKeyNavigation },
                rootChildren.map((key) => (React.createElement(CascadingMenuOption, { key: key, option: options[key], options: options, rootKey: rootKey, selectedOptionKey: selectedOptionKey, onClick: onClick, testId: testId, setFocusedOptionIndex: setFocusedOptionIndex, cascadingOptionsContainerRef: cascadingOptionsContainerRef, focusedOptionRef: focusableOptions }))),
                renderLoaderOrNoResultLabel()))));
};
export const SideNavigationHeader = ({ activeCascadingMenuOptionKey, cascadingMenuOptions = [], cascadingMenuSearchPlaceholder = "", checkboxesState, /// CheckboxProps[]
heading, subtext, hasCheckbox, hasSearch, isCascadingMenu = false, isCollapsible = false, key, loader, noResultLabel = "No results found", prefix, theme, searchText, searchPlaceholder, showCascadingMenuSearchInput = false, hasSeparator = true, suffix, triggerCascadingMenuOnClick = false, onCascadingOptionClick = noop, onCascadingMenuSearchTextChange = noop, onCheckboxClick, onSearchTextChange = noop, hasSliderHeader = false, cascadingMenuWidth, testId, }) => {
    // TODO: confirm the condition
    // if (_.isEmpty(props)) return null;
    var _a, _b;
    const [isCascadingMenuOpen, setIsCascadingMenuOpen] = useState(false);
    const cascadingMenuTriggerRef = useRef(null);
    const cascadingMenuIconButtonTriggerRef = useRef(null);
    const cascadingMenuTimeoutRef = useRef(null);
    const [showHeaderTooltip, setShowHeaderTooltip] = React.useState(false);
    const sideNavHeaderRef = useRef(null);
    const sideNavHeaderSubtextRef = useRef(null);
    const SideNavigationContext = useContext(SliderSubmenuContext);
    const { isSideNavExpandedCompletely, setActiveItemKey, headerCascadingMenuSearchText, setHeaderCascadingMenuSearchText, } = SideNavigationContext;
    const headerCheckbox = checkboxesState === null || checkboxesState === void 0 ? void 0 : checkboxesState.find((checkboxes) => checkboxes.key === key);
    const headerID = useMemo(() => _.uniqueId("side-navigation-header-"), []);
    const handleCascadingMenuSearchTextChange = (value) => {
        if (setHeaderCascadingMenuSearchText)
            setHeaderCascadingMenuSearchText(value);
        onCascadingMenuSearchTextChange(value);
    };
    /**
     * ! NOTE: isSideNavExpandedCompletely is used to check
     * ! if the sideNav is expanded completely
     * ! and is heavily relied upon for the truncation of the header text
     * ! any issues with the truncation of the header text
     * ! should be checked here first
     */
    useEffect(() => {
        if (sideNavHeaderRef && sideNavHeaderRef.current) {
            const { scrollWidth, offsetWidth } = sideNavHeaderRef.current;
            setShowHeaderTooltip(scrollWidth > offsetWidth);
        }
    }, [heading, isSideNavExpandedCompletely]);
    const showHeaderSubtextTooltip = useTooltipVisibilityObserver({
        elementRef: sideNavHeaderSubtextRef,
        dependencies: [subtext, isSideNavExpandedCompletely],
    });
    useEffect(() => {
        if (isCascadingMenu) {
            document.addEventListener("click", (e) => {
                toggleCascadingMenuOnClick(cascadingMenuIconButtonTriggerRef, e.target, setIsCascadingMenuOpen);
            });
            return () => {
                document.removeEventListener("click", (e) => {
                    toggleCascadingMenuOnClick(cascadingMenuIconButtonTriggerRef, e.target, setIsCascadingMenuOpen);
                });
            };
        }
    }, []);
    const isHeadingPresent = heading && heading.length > 0;
    const hasHeaderContent = isHeadingPresent || hasSearch;
    // Returning null if there is no header content
    // Keep this after the state/ref declarations & hooks
    if (!hasHeaderContent)
        return null;
    const headerPaddingClasses = (() => {
        if (isCollapsible)
            return "px-[18px]";
        return hasCheckbox || isValidElement(prefix) ? "pl-[18px] pr-5" : "px-5";
    })();
    const headerHoverClass = cx(theme === "subtle"
        ? "hover:bg-surface-secondary-hover"
        : "hover:bg-surface-primary-hover");
    const headerAcitiveClass = cx(theme === "subtle"
        ? "bg-surface-secondary-active"
        : "bg-surface-primary-active");
    const headerContainerClasses = cx("flex flex-col justify-center", {
        "border-b border-secondary mb-2": hasSeparator,
        "mb-1": hasHeaderContent && !hasSeparator,
        "gap-0.5": hasSearch,
    });
    const headerContentClasses = cx("w-full flex gap-2 items-center h-10 keyboard-focus-ring !outline-offset-[-1px] mt-1.5", headerPaddingClasses, isCascadingMenuOpen && headerAcitiveClass, isCascadingMenu && `${headerHoverClass} cursor-pointer`, hasSearch ? "mb-1.5" : "mb-[5px]");
    const headingAndSuffixContainerClasses = cx("flex w-full items-center justify-between gap-2", "truncate", isCollapsible && opacityAnimationClasses);
    const searchBarClasses = cx(headerPaddingClasses, "my-2");
    const headerOptionsByKeys = cascadingMenuOptions && cascadingMenuOptions.length >= 0
        ? _.keyBy(cascadingMenuOptions, "key")
        : {};
    const hasSuffix = isValidElement(suffix) || isCascadingMenu;
    const renderSuffix = () => {
        if (!isValidElement(suffix) && isCascadingMenu) {
            return React.createElement(ChevronRightOutlined, { size: "xx-small", variant: "subtle" });
        }
        if (isValidElement(suffix)) {
            return renderAffixElement(suffix, false);
        }
        return null;
    };
    const onHeaderCascadingMenuOptionClick = (key) => {
        onCascadingOptionClick(key);
        setIsCascadingMenuOpen(!isCascadingMenuOpen);
    };
    const getTabIndex = () => {
        if (isCascadingMenu)
            return 0;
        return -1;
    };
    const cascadingMenuHasSearchText = headerCascadingMenuSearchText && headerCascadingMenuSearchText.length > 0;
    return (React.createElement("div", { className: headerContainerClasses },
        isHeadingPresent && (React.createElement("div", { className: headerContentClasses, ref: cascadingMenuTriggerRef, tabIndex: getTabIndex(), onKeyDown: (e) => {
                var _a;
                if (e.key === "Enter") {
                    e.stopPropagation();
                    isCascadingMenu && setIsCascadingMenuOpen(!isCascadingMenuOpen);
                    (_a = cascadingMenuIconButtonTriggerRef.current) === null || _a === void 0 ? void 0 : _a.focus();
                    e.preventDefault();
                }
            }, onClick: (e) => {
                if (!isCascadingMenu)
                    return;
                if (!triggerCascadingMenuOnClick) {
                    e.stopPropagation();
                    e.preventDefault();
                    return;
                }
                setActiveItemKey("header");
                setIsCascadingMenuOpen(true);
                e.stopPropagation();
                return;
            }, onMouseDown: (e) => {
                if (isCascadingMenu && !triggerCascadingMenuOnClick) {
                    e.stopPropagation();
                    e.preventDefault();
                    return;
                }
            }, onMouseEnter: (e) => {
                if (triggerCascadingMenuOnClick)
                    return;
                if (cascadingMenuTimeoutRef.current) {
                    clearTimeout(cascadingMenuTimeoutRef.current);
                }
                cascadingMenuTimeoutRef.current = window.setTimeout(() => {
                    isCascadingMenu && setIsCascadingMenuOpen(true);
                }, 200);
            }, onMouseLeave: (e) => {
                if (triggerCascadingMenuOnClick || cascadingMenuHasSearchText)
                    return;
                if (cascadingMenuTimeoutRef.current) {
                    clearTimeout(cascadingMenuTimeoutRef.current);
                }
                cascadingMenuTimeoutRef.current = window.setTimeout(() => {
                    isCascadingMenu && setIsCascadingMenuOpen(false);
                }, 200);
            }, onFocus: (e) => {
                setActiveItemKey("header");
                e.stopPropagation();
            }, "data-test-id": isCascadingMenu
                ? getTestId({
                    testId,
                    appendText: "sideNavigation-header",
                })
                : undefined },
            hasCheckbox && (React.createElement(Checkbox
            // shouldStopPropagation
            , { 
                // shouldStopPropagation
                dsVersion: "2.0", size: "x-small", testId: testId, isChecked: headerCheckbox === null || headerCheckbox === void 0 ? void 0 : headerCheckbox.isChecked, isIndeterminate: headerCheckbox === null || headerCheckbox === void 0 ? void 0 : headerCheckbox.isIndeterminate, onChange: () => {
                    if (onCheckboxClick && key !== null) {
                        onCheckboxClick(key);
                    }
                } })),
            isValidElement(prefix) && React.createElement("div", { className: "flex" }, prefix),
            React.createElement("div", { className: headingAndSuffixContainerClasses, style: {
                    transition: "opacity 0.16s cubic-bezier(1,0,1,.64)",
                } },
                React.createElement("div", { className: "truncate" },
                    React.createElement(Tooltip, { dsVersion: "2.0", tooltip: heading, placement: "bottomLeft", visible: showHeaderTooltip, overlayInnerStyle: { maxWidth: "280px" }, align: { offset: [0, -4] } },
                        React.createElement("div", { dir: "auto", className: "flex-1 text-heading-6 truncate text-primary", ref: sideNavHeaderRef, id: headerID }, heading)),
                    React.createElement(Tooltip, { dsVersion: "2.0", tooltip: subtext, placement: "bottomLeft", visible: showHeaderSubtextTooltip, overlayInnerStyle: { maxWidth: "280px" }, align: { offset: [0, -4] } },
                        React.createElement("div", { dir: "auto", className: "text-secondary max-w-full w-fit text-body-s truncate -mt-0.5", ref: sideNavHeaderSubtextRef }, subtext))),
                hasSuffix && React.createElement("div", { className: "inline-flex" }, renderSuffix()),
                createPortal(React.createElement(CascadingMenu, { rootChildren: (_b = (_a = headerOptionsByKeys["root"]) === null || _a === void 0 ? void 0 : _a.children) !== null && _b !== void 0 ? _b : [], selectedOptionKey: activeCascadingMenuOptionKey, isCascadingMenuOpen: isCascadingMenuOpen, loader: loader, noResultLabel: noResultLabel, showSearchInput: showCascadingMenuSearchInput, searchInputPlaceholder: cascadingMenuSearchPlaceholder, options: headerOptionsByKeys, positionOffset: [0, -9], rootKey: "root", style: { maxHeight: "290px", overflowY: "auto" }, setIsCascadingMenuOpen: setIsCascadingMenuOpen, triggerContainerRef: cascadingMenuTriggerRef, onClick: onHeaderCascadingMenuOptionClick, onSearchTextChange: handleCascadingMenuSearchTextChange, cascadingMenuWidth: cascadingMenuWidth, testId: testId }), document.body)))),
        hasSearch && (React.createElement("div", { className: searchBarClasses },
            React.createElement(SearchInput, Object.assign({ dsVersion: "2.0", testId: getTestId({
                    testId,
                    appendText: "sideNavigation",
                }), "aria-labelledby": headerID, placeholder: searchPlaceholder, value: searchText, onChange: onSearchTextChange }, {
                style: {
                    backgroundColor: "transparent",
                },
            }))))));
};
// helper component to render options
const SideNavigationOption = ({ options, rootNodeKey, selectedOptionKey, _onClick, rootKey, showSuffixOnHover, testId, onCheckboxClick, checkboxesState, showCheckboxesForAll, isCollapsible, triggerCascadingMenuOnClick, onAccordionClick, hasStickyHeaders, }) => {
    var _a, _b;
    if (options[rootNodeKey] && options[rootNodeKey].children) {
        return (_b = (_a = options[rootNodeKey]) === null || _a === void 0 ? void 0 : _a.children) === null || _b === void 0 ? void 0 : _b.map((rootChildKey) => {
            switch (options[rootChildKey].tier) {
                case 2:
                    return (React.createElement(TierTwoOption, { key: rootChildKey, option: options[rootChildKey], selectedOptionKey: selectedOptionKey, onClick: _onClick, options: options, rootKey: rootKey, testId: testId, showSuffixOnHover: showSuffixOnHover, onCheckboxClick: onCheckboxClick, checkboxesState: checkboxesState, parentHasCheckbox: options[rootNodeKey].hasCheckbox, showCheckboxesForAll: showCheckboxesForAll, isCollapsible: isCollapsible, onAccordionClick: onAccordionClick, hasStickyHeaders: hasStickyHeaders }));
                case 1:
                default:
                    return (React.createElement(TierOneOption, { key: rootChildKey, option: options[rootChildKey], selectedOptionKey: selectedOptionKey, onClick: _onClick, options: options, rootKey: rootKey, testId: testId, showSuffixOnHover: showSuffixOnHover, onCheckboxClick: onCheckboxClick, checkboxesState: checkboxesState, parentHasCheckbox: options[rootNodeKey].hasCheckbox, showCheckboxesForAll: showCheckboxesForAll, isCollapsible: isCollapsible, triggerCascadingMenuOnClick: triggerCascadingMenuOnClick, onAccordionClick: onAccordionClick }));
            }
        });
    }
    return null;
};
export const SideNavigationV2 = forwardRef((props, forwardedRef) => {
    const { bottomElement = null, header, theme = "light", options: initialOptions = [], onClick = noop, selectedOptionKey = "", onBackClick = noop, isResizable = false, isCollapsible = false, rootKey = "root", showSuffixOnHover = false, testId, onCheckboxClick, checkboxesState, showCheckboxesForAll = false, padding, footerRootkey = "root", footerOptions: initialFooterOptions = [], triggerCascadingMenuOnClick = false, areShortcutsEnabled = false, onScrollEnd, infiniteScrollLoader, isMatchingTextEnabled = false, noResultLabel = "No results found", noResultDescription, onAccordionClick, onExpandedChange, scrollContainerRef, hideRightBorder = false, hasStickyHeaders = false, } = props;
    const { areShortcutsEnabled: areShortcutsEnabledPreferenceValue } = useKeyboardShortcutsContext();
    const areShortcutsEnabledLocal = areShortcutsEnabledPreferenceValue &&
        areShortcutsEnabled &&
        getShortcutSupportStatus(initialOptions, initialFooterOptions) ===
            SHORTCUTS_SUPPORTED;
    const { options, footerOptions } = useMemo(() => {
        const addDefaultShortcuts = getShouldAddDefaultShortcutsStatus(initialOptions, initialFooterOptions) === ADD_DEFAULT_SHORTCUTS;
        if (areShortcutsEnabledLocal && addDefaultShortcuts) {
            return getOptionsWithDefaultShortcuts(initialOptions, initialFooterOptions);
        }
        return { options: initialOptions, footerOptions: initialFooterOptions };
    }, [initialOptions, initialFooterOptions, areShortcutsEnabledLocal]);
    const handleShortcuts = (pressedKeys) => {
        var _a;
        const pressedKey = (_a = _first(pressedKeys)) !== null && _a !== void 0 ? _a : fallbackPressedKey;
        const matchingOption = findOptionFromShortcut(options, footerOptions, pressedKey);
        if (!matchingOption)
            return false;
        if (matchingOption.isDisabled)
            return false;
        onClick(matchingOption.key);
        return true;
    };
    useKeyboardShortcuts({
        areShortcutsEnabled: areShortcutsEnabledLocal,
        handleShortcuts,
    });
    const { activeCascadingMenuOptionKey, cascadingMenuOptions = [], cascadingMenuSearchPlaceholder = "Search...", heading, subtext, hasCheckbox = false, hasSearch = false, isCascadingMenu = false, loader, key, noResultLabel: noResultLabelForHeader, prefix, searchPlaceholder = "Search...", showCascadingMenuSearchInput, hasSeparator = true, searchText = "", suffix, onCascadingOptionClick, onCascadingMenuSearchTextChange, onSearchTextChange, cascadingMenuWidth, } = header || { heading: "", hasCheckbox: false, hasSearch: false };
    const hasFooterSliderSubmenu = footerOptions.some((option) => option.isSliderSubmenu);
    // Only merge arrays when footer has slider submenus
    const _options = hasFooterSliderSubmenu
        ? _.keyBy([...options, ...footerOptions], "key")
        : _.keyBy(options, "key");
    const _footerOptions = _.keyBy(footerOptions, "key");
    // Minimum sidenav width
    const minOffsetValue = 256;
    const containerRef = useRef(null);
    const footerRef = useRef(null);
    const sideNavigationRef = useRef(null);
    const sideNavigationListRef = useRef(null);
    const composedSideNavigationListRef = composeRefs(scrollContainerRef, sideNavigationListRef);
    const [sliderSubmenuHeader, setSliderSubemenuHeader] = useState();
    const [rootNodeKey, setRootNodeKey] = useState(rootKey);
    const [sidebarWidth, setSidebarWidth] = useState(minOffsetValue);
    const [activeItemKey, setActiveItemKey] = useState("");
    const [isSideNavCollapsed, setIsSideNavCollapsed] = useState(true);
    const [hasAnActiveCascadingMenu, setHasAnActiveCascadingMenu] = useState(false);
    const [isSideNavExpandedCompletely, setIsSideNavExpandedCompletely] = useState(false);
    const [headerCascadingMenuSearchText, setHeaderCascadingMenuSearchText] = useState("");
    const [scrollStack, setScrollStack] = useState([
        {
            key: rootKey,
            scrollPosition: {
                left: 0,
                top: 0,
            },
        },
    ]);
    const previousStackAction = useRef("push");
    const isSlidingMenu = options.some((option) => option.isSliderSubmenu);
    const headerCascadingMenuOptions = addCascadingMenuFieldToRootOption(cascadingMenuOptions);
    useEffect(() => {
        if (!isCollapsible)
            return;
        const handleClickOutside = (event) => {
            setIsSideNavCollapsed((prev) => {
                if (sideNavigationRef.current &&
                    !sideNavigationRef.current.contains(event.target))
                    return true;
                return prev;
            });
        };
        document.addEventListener("click", handleClickOutside);
        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
    }, [isCollapsible]);
    useEffect(() => {
        function checkSideNavigationIsCollapsed(e) {
            if (e.propertyName !== "width")
                return;
            const targetElement = e.target;
            const targetWidth = targetElement.offsetWidth;
            setIsSideNavExpandedCompletely(targetWidth >= SIDE_NAVIGATION_WIDTH);
        }
        const sideNavigationElement = sideNavigationRef.current;
        if (sideNavigationElement) {
            sideNavigationElement.addEventListener("transitionend", checkSideNavigationIsCollapsed);
            return () => {
                sideNavigationElement.removeEventListener("transitionend", checkSideNavigationIsCollapsed);
            };
        }
    }, []);
    useEffect(() => {
        if (!isCollapsible)
            return;
        onExpandedChange === null || onExpandedChange === void 0 ? void 0 : onExpandedChange(!isSideNavCollapsed);
    }, [isSideNavCollapsed, isCollapsible, onExpandedChange]);
    /* This function applies GSAP animation to both the main container and footer container */
    const animateContainers = (direction) => {
        const containers = [containerRef.current, footerRef.current];
        for (const container of containers) {
            if (container) {
                gsap.from(container, {
                    x: sidebarWidth * direction,
                    ease: "none",
                    duration: 0.15,
                });
            }
        }
    };
    // attaching gsap animation with onBackClick
    const _onBackClick = (key) => {
        animateContainers(-1);
        onBackClick(key);
        updateScrollStack("pop", key);
    };
    // attaching gsap animation with onClick
    const _onClick = (key) => {
        var _a, _b, _c;
        const parentKey = (_a = _options[key]) === null || _a === void 0 ? void 0 : _a.parent;
        const isParentSliderSubmenu = (_b = _options[parentKey !== null && parentKey !== void 0 ? parentKey : ""]) === null || _b === void 0 ? void 0 : _b.isSliderSubmenu;
        const hasParentKeySameAsRootKey = rootNodeKey === parentKey && parentKey !== undefined;
        if (((_c = _options[key]) === null || _c === void 0 ? void 0 : _c.isSliderSubmenu) ||
            (isParentSliderSubmenu && !hasParentKeySameAsRootKey)) {
            animateContainers(1);
            updateScrollStack("push", key);
        }
        onClick(key);
    };
    const collapsibleStateClasses = cx(!isSideNavCollapsed || hasAnActiveCascadingMenu
        ? "w-[240px] side-navigation-expanded"
        : "w-[61px]");
    const sidenavClasses = cx(
    // ! NOTE:  side-navigation-v2 class is used to apply a width of 240px when any element inside the sideNav is focused
    // using keyboard, this width is applied with !important to override the width of 61px which is applied
    // directly through "style" object to the sideNav element thus we need to use !important to override it
    "flex grow h-full overflow-x-visible relative group/sidenav sidenav-transition side-navigation-v2", { "border-r-1 border-secondary": !hideRightBorder }, 
    // ! NOTE : W-60  === SIDE_NAVIGATION_WIDTH i.e. 240px
    // ! IF YOU CHANGE THIS VALUE, MAKE SURE TO CHANGE THE VALUE OF SIDE_NAVIGATION_WIDTH
    isCollapsible ? collapsibleStateClasses : "w-60");
    const containerClasses = cx("w-full box-border overflow-x-visible h-full flex flex-col overflow-hidden", {
        "pt-2": !header,
    });
    const containerWrapperClasses = cx("h-full w-full box-border flex flex-col", {
        "overflow-x-hidden": isSlidingMenu,
        "bg-surface-primary-enabled": theme === "light",
        "bg-surface-secondary-enabled": theme === "subtle",
    });
    useEffect(() => {
        var _a;
        if (previousStackAction.current !== "pop")
            return;
        const scrollElement = scrollStack[scrollStack.length - 1];
        if (!scrollElement)
            return;
        const { left, top } = scrollElement.scrollPosition;
        (_a = sideNavigationListRef === null || sideNavigationListRef === void 0 ? void 0 : sideNavigationListRef.current) === null || _a === void 0 ? void 0 : _a.scroll({
            left,
            top,
            behavior: "instant",
        });
    }, [scrollStack, rootNodeKey, sideNavigationListRef]);
    // Render deeper level navList asdefault view based on selectedOptionKey
    useEffect(() => {
        var _a, _b;
        if (selectedOptionKey) {
            const targetParentKey = getParentOptionKey(selectedOptionKey, _options, rootKey);
            if (!_options[targetParentKey])
                return;
            // TODO: refactor _isDisabled and isOptionSelected
            const _isDisabled = (_a = _options[targetParentKey].isDisabled) !== null && _a !== void 0 ? _a : false;
            const _sliderSubmenu = (_b = _options[targetParentKey].sliderSubmenu) !== null && _b !== void 0 ? _b : {};
            const isOptionSelected = selectedOptionKey === targetParentKey; // presumably it will always be false
            setRootNodeKey((prev) => {
                if (targetParentKey === footerRootkey)
                    return prev;
                return targetParentKey;
            });
            setSliderSubemenuHeader(targetParentKey === rootKey || targetParentKey === footerRootkey
                ? undefined
                : renderSliderSubmenuHeader(_options, targetParentKey, _isDisabled, isOptionSelected, theme, setRootNodeKey, setSliderSubemenuHeader, _onBackClick, rootKey, testId, header, _sliderSubmenu));
        }
    }, [selectedOptionKey, rootKey, options]);
    const updateScrollStack = (action, key, scrollPosition = { left: 0, top: 0 }) => {
        setScrollStack((prev) => {
            const newStack = [...prev];
            switch (action) {
                case "push": {
                    previousStackAction.current = "push";
                    newStack.push({
                        key,
                        scrollPosition,
                    });
                    break;
                }
                case "pop": {
                    // reset the value of stack if the whole stack is empty
                    if (newStack.length === 0)
                        return [
                            {
                                key: rootKey,
                                scrollPosition: {
                                    left: 0,
                                    top: 0,
                                },
                            },
                        ];
                    previousStackAction.current = "pop";
                    newStack.pop();
                    break;
                }
                case "replace": {
                    previousStackAction.current = "replace";
                    if (newStack.length === 0)
                        return newStack;
                    newStack[newStack.length - 1] = Object.assign(Object.assign({}, newStack[newStack.length - 1]), { scrollPosition });
                    break;
                }
            }
            return newStack;
        });
    };
    const handleScroll = (e) => {
        const target = e.target;
        const scrollPosition = {
            left: target.scrollLeft,
            top: target.scrollTop,
        };
        updateScrollStack("replace", rootNodeKey, scrollPosition);
    };
    const renderFooterOptions = () => {
        var _a, _b;
        const shouldRenderFooter = (() => {
            const hasFooterOptions = !_.isEmpty(_footerOptions);
            const isNotRootNode = rootNodeKey !== rootKey;
            const shouldSkipForSliderSubmenu = isNotRootNode && hasFooterSliderSubmenu;
            return hasFooterOptions && !shouldSkipForSliderSubmenu;
        })();
        if (!shouldRenderFooter)
            return null;
        const footerOptionsToDisplay = (_b = (_a = _footerOptions[footerRootkey]) === null || _a === void 0 ? void 0 : _a.children) !== null && _b !== void 0 ? _b : [];
        const footerContainerClasses = cx({
            "bg-surface-primary-enabled": theme === "light",
            "bg-surface-secondary-enabled": theme === "subtle",
        });
        return (React.createElement("div", { className: footerContainerClasses }, footerOptionsToDisplay.map((footerOptionKey) => (React.createElement(TierOneOption, { key: footerOptionKey, option: _footerOptions[footerOptionKey], rootKey: footerRootkey, selectedOptionKey: selectedOptionKey, onClick: _onClick, options: _footerOptions, testId: testId, showSuffixOnHover: showSuffixOnHover, onCheckboxClick: onCheckboxClick, checkboxesState: checkboxesState, parentHasCheckbox: false, showCheckboxesForAll: showCheckboxesForAll, isCollapsible: isCollapsible, triggerCascadingMenuOnClick: triggerCascadingMenuOnClick })))));
    };
    useEffect(() => {
        const scrollContainer = sideNavigationListRef.current;
        if (!scrollContainer)
            return;
        const onScroll = () => {
            const hasReachedBottom = scrollContainer.scrollHeight -
                scrollContainer.scrollTop -
                scrollContainer.clientHeight <
                1;
            if (hasReachedBottom && typeof onScrollEnd === "function") {
                onScrollEnd();
            }
        };
        scrollContainer.addEventListener("scroll", onScroll);
        return () => {
            scrollContainer.removeEventListener("scroll", onScroll);
        };
    }, [onScrollEnd]);
    /*

      we are adding bottom spacing if bottomElement is present for future proofing,
      in case such request comes up we will have to tweak only the spacing
    
    */
    const renderNoResultLabel = () => {
        const shouldDisplayNoResultLabel = (() => {
            const rootNodeHasNoChildren = areOptionsEmpty(options, rootKey);
            const footerRootNodeHasNoChildren = areOptionsEmpty(footerOptions, footerRootkey);
            return rootNodeHasNoChildren && footerRootNodeHasNoChildren;
        })();
        if (!shouldDisplayNoResultLabel || !hasSearch)
            return null;
        const isBottomElementPresent = isValidElement(bottomElement);
        const shouldDisplayDescription = noResultDescription && noResultDescription.length > 0;
        const noResultLabelWrapperClasses = cx("flex text-secondary flex-col items-center justify-center mt-10 gap-1 text-center mx-8", { "mb-10": isBottomElementPresent });
        // not using variant=subtle for <SearchOutlined/> , as it enforces v1 tokens here,
        // so using className to override the color with v2 tokens (can be reverted once icons are updated with v2 tokens)
        return (React.createElement("div", { className: noResultLabelWrapperClasses },
            React.createElement(SearchOutlined, { className: "icon-secondary" }),
            React.createElement("div", { className: "text-label-l mt-1" }, noResultLabel),
            shouldDisplayDescription && (React.createElement("div", { className: "text-body" }, noResultDescription))));
    };
    return (React.createElement(SliderSubmenuContext.Provider, { value: {
            setSliderSubemenuHeader,
            rootNodeKey,
            setRootNodeKey,
            onBackClickCallback: _onBackClick,
            activeItemKey,
            setActiveItemKey,
            hasAnActiveCascadingMenu,
            setHasAnActiveCascadingMenu,
            isMatchingTextEnabled,
            isSideNavCollapsed,
            isSideNavExpandedCompletely,
            sideNavigationRef,
            sideNavigationListRef,
            headerCascadingMenuSearchText,
            setHeaderCascadingMenuSearchText,
            searchText,
            theme,
        } },
        React.createElement("div", { "data-ds-version": "2.0", className: sidenavClasses, "data-test-id": getTestId({
                testId,
                appendText: `sideNavigation-container`,
            }), ref: sideNavigationRef, onTouchStart: () => {
                setIsSideNavCollapsed(() => {
                    if (isCollapsible)
                        return false;
                    return true;
                });
            }, onMouseEnter: () => setIsSideNavCollapsed((prev) => {
                if (isCollapsible)
                    return false;
                return prev;
            }), onMouseLeave: () => setIsSideNavCollapsed((prev) => {
                if (isCollapsible && !headerCascadingMenuSearchText)
                    return true;
                return prev;
            }) },
            React.createElement("div", { className: containerWrapperClasses, ref: forwardedRef, tabIndex: -1 },
                React.createElement("div", { className: containerClasses, style: { padding: padding }, ref: containerRef }, sliderSubmenuHeader !== null && sliderSubmenuHeader !== void 0 ? sliderSubmenuHeader : (React.createElement(SideNavigationHeader, { activeCascadingMenuOptionKey: activeCascadingMenuOptionKey, cascadingMenuOptions: headerCascadingMenuOptions, cascadingMenuSearchPlaceholder: cascadingMenuSearchPlaceholder, checkboxesState: checkboxesState, heading: heading, subtext: subtext, hasCheckbox: hasCheckbox, hasSearch: hasSearch, hasSeparator: hasSeparator, isCascadingMenu: isCascadingMenu, isCollapsible: isCollapsible, key: key, loader: loader, noResultLabel: noResultLabelForHeader, prefix: prefix, triggerCascadingMenuOnClick: triggerCascadingMenuOnClick, searchPlaceholder: searchPlaceholder, showCascadingMenuSearchInput: showCascadingMenuSearchInput, suffix: suffix, onCascadingOptionClick: onCascadingOptionClick, onCascadingMenuSearchTextChange: onCascadingMenuSearchTextChange, onCheckboxClick: onCheckboxClick, onSearchTextChange: onSearchTextChange, testId: testId, searchText: searchText, cascadingMenuWidth: cascadingMenuWidth })),
                    React.createElement("div", { className: "overflow-auto h-full", ref: composedSideNavigationListRef, onScroll: handleScroll },
                        React.createElement(SideNavigationOption, { options: _options, rootNodeKey: rootNodeKey, selectedOptionKey: selectedOptionKey, _onClick: _onClick, rootKey: rootKey, showSuffixOnHover: showSuffixOnHover, testId: testId, checkboxesState: checkboxesState, onCheckboxClick: onCheckboxClick, showCheckboxesForAll: showCheckboxesForAll, isCollapsible: isCollapsible, triggerCascadingMenuOnClick: triggerCascadingMenuOnClick, onAccordionClick: onAccordionClick, hasStickyHeaders: hasStickyHeaders }),
                        renderNoResultLabel(),
                        bottomElement,
                        isValidElement(infiniteScrollLoader) && infiniteScrollLoader)),
                React.createElement("div", { ref: footerRef }, renderFooterOptions())))));
});
SideNavigationV2.displayName = "SideNavigation";
//# sourceMappingURL=SideNavigation.js.map
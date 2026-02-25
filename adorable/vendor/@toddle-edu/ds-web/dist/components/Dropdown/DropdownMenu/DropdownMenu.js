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
import React, { isValidElement, useContext, useEffect, useMemo, useRef, useState, } from "react";
import { flushSync } from "react-dom";
import { Menu } from "antd";
import { DropdownSubMenu } from "../DropdownSubMenu/DropdownSubMenu";
import { DropdownMenuItem } from "../DropdownMenuItem/DropdownMenuItem";
import cx from "classnames";
import MenuContext from "../context/MenuContext";
import { ChevronRightOutlined, SearchOutlined, } from "@toddle-edu/ds-icons";
import { noop, getTestId, fallbackPressedKey, ConditionalWrapper, SHORTCUTS_SUPPORTED, ADD_DEFAULT_SHORTCUTS, } from "../../../Utils/commonHelpers";
import { SearchInput } from "../../../deprecated/SearchInput";
import { useTextWrappingDetection } from "../../../hooks/useTextWrappingDetection";
import { Divider } from "../../Divider";
import { elevations } from "@toddle-edu/ds-theme";
import { useTranslation } from "../../../Utils/DSContext";
import useKeyboardShortcuts from "../../../hooks/useKeyboardShortcuts";
import { useKeyboardShortcutsContext } from "../../../Utils/KeyboardShortcutsContext";
import _first from "lodash/first";
import _ from "lodash";
import { DropdownMenuToPrefixSizeMap, NoResultDescriptionSizeMap, NoResultTextSizeMap, PaddingTopDropdownMap, } from "../commonStyles";
import { getOptionsWithDefaultShortcuts, getShouldAddDefaultShortcutsStatus, getShortcutSupportStatus, findOptionByShortcut, } from "../commonHelpers";
import useTooltipVisibilityObserver from "../../../hooks/useTooltipVisibilityObserver";
import { Tooltip } from "../../../deprecated/Tooltip";
const DropdownMenuItemGroup = Menu.ItemGroup;
const MAX_ELEMENTS_IN_OVERLAY = 7;
const DropdownMenuPaddingBottomMap = {
    small: "pb-1",
    medium: "pb-2",
    large: "pb-2",
};
const RenderCustomOverlay = ({ overlay }) => {
    return overlay;
};
const getOption = (options, keyPath) => {
    // checks recursively for the option that has the same keypath as the argument
    if (!options)
        return;
    let myKeyPath = [...keyPath];
    let myOptions = [...options];
    if (keyPath.length === 1) {
        let subOption;
        options.forEach((option) => {
            var _a;
            let childOptions = (_a = option.options) !== null && _a !== void 0 ? _a : [];
            let foundOption = childOptions.find((childOption) => childOption.key === keyPath[0]);
            if (foundOption)
                subOption = foundOption;
        });
        return options.find((option) => option.key === keyPath[0]) || subOption;
    }
    while (myKeyPath.length > 1) {
        let currentKey = myKeyPath.pop();
        let currentOption = myOptions === null || myOptions === void 0 ? void 0 : myOptions.find((option) => option.key === currentKey);
        if (currentOption && currentOption.options) {
            myOptions = currentOption.options;
        }
    }
    return myOptions.find((option) => {
        return option.key === myKeyPath[0];
    });
};
export function DropdownMenu(props) {
    var _a, _b;
    const t = useTranslation(props.lang);
    const { activeKey: activekey, children, className, dropdownName = "dropdownMenu", focusOverlay, hasMultilineOptions = false, infiniteScrollLoader, isMatchingTextEnabled, isSearchEnabled = false, isVisible, itemTitleContainerStyle = {}, loader, noResultDescription, noResultLabel = t("no_result"), options: initialOptions, overlayHeight = "none", placeholder = t("search"), searchText: _searchText = "", selectionType = "tick", shouldStopPropagation = false, showNoResultBanner = true, showSelection = false, size = "medium", staticOption, style = {}, testId = "", triggerSubmenuOnClick = false, value = "", onClick = noop, onScrollEnd, onSearchTextChange, onShortcutPress, getTooltipContainer } = props, rest = __rest(props, ["activeKey", "children", "className", "dropdownName", "focusOverlay", "hasMultilineOptions", "infiniteScrollLoader", "isMatchingTextEnabled", "isSearchEnabled", "isVisible", "itemTitleContainerStyle", "loader", "noResultDescription", "noResultLabel", "options", "overlayHeight", "placeholder", "searchText", "selectionType", "shouldStopPropagation", "showNoResultBanner", "showSelection", "size", "staticOption", "style", "testId", "triggerSubmenuOnClick", "value", "onClick", "onScrollEnd", "onSearchTextChange", "onShortcutPress", "getTooltipContainer"]);
    const menuContextConsumer = useContext(MenuContext);
    const searchInputRef = useRef(null);
    const containerRef = useRef(null);
    const menuRef = useRef(null);
    const [openKeys, setOpenKeys] = useState([]);
    const [activeKey, setActiveKey] = useState((_b = (_a = props.activeKey) !== null && _a !== void 0 ? _a : value) !== null && _b !== void 0 ? _b : undefined);
    const [menuOverlayHeight, setMenuOverlayHeight] = useState("");
    const [searchText, setSearchText] = useState(_searchText);
    const { areShortcutsEnabled } = useKeyboardShortcutsContext();
    const areShortcutsEnabledLocal = areShortcutsEnabled &&
        !!onShortcutPress &&
        getShortcutSupportStatus(initialOptions !== null && initialOptions !== void 0 ? initialOptions : []) === SHORTCUTS_SUPPORTED;
    const options = useMemo(() => {
        const shouldAddDefaultShortcuts = getShouldAddDefaultShortcutsStatus(initialOptions !== null && initialOptions !== void 0 ? initialOptions : []) ===
            ADD_DEFAULT_SHORTCUTS;
        if (areShortcutsEnabledLocal && shouldAddDefaultShortcuts) {
            return getOptionsWithDefaultShortcuts(initialOptions !== null && initialOptions !== void 0 ? initialOptions : []);
        }
        return initialOptions;
    }, [initialOptions, areShortcutsEnabledLocal]);
    useEffect(() => {
        setSearchText(_searchText);
    }, [_searchText]);
    useEffect(() => {
        var _a, _b;
        setActiveKey((_b = (_a = props.activeKey) !== null && _a !== void 0 ? _a : value) !== null && _b !== void 0 ? _b : undefined);
    }, [value, props.activeKey]);
    useEffect(() => {
        const { setShowSelection, setSelectionType } = menuContextConsumer;
        if (setShowSelection) {
            setShowSelection(showSelection);
        }
        if (setSelectionType) {
            setSelectionType(selectionType);
        }
    }, []);
    useEffect(() => {
        if (focusOverlay !== null && focusOverlay !== void 0 ? focusOverlay : isVisible)
            setTimeout(() => {
                var _a;
                const ulNode = (_a = containerRef.current) === null || _a === void 0 ? void 0 : _a.querySelector("ul");
                const valueNode = document.querySelector(`[data-focus-id="${value}"]`);
                const liNode = ulNode === null || ulNode === void 0 ? void 0 : ulNode.querySelector("li");
                const preventScroll = { preventScroll: true };
                if (valueNode instanceof HTMLElement) {
                    // If there is a selected value, shift focus
                    // to that option when overlay is opened
                    valueNode.focus(preventScroll);
                }
                else if (focusOverlay) {
                    // If focusOverlay, to give user visual indication that
                    // the options are accessible, focus the first option
                    liNode === null || liNode === void 0 ? void 0 : liNode.focus(preventScroll);
                }
                else {
                    // Focus the dropdown overlay if nothing above is true
                    ulNode === null || ulNode === void 0 ? void 0 : ulNode.focus(preventScroll);
                }
            }, 50);
    }, [focusOverlay, isVisible]);
    useEffect(() => {
        const { setSelectedItem } = menuContextConsumer;
        let isOptionSet = false;
        const findSelectedItem = (option) => {
            var _a;
            if (option.key === value) {
                setSelectedItem({
                    key: option.key,
                    label: option.label,
                    icon: option.icon,
                });
                isOptionSet = true;
                return;
            }
            (_a = option.options) === null || _a === void 0 ? void 0 : _a.forEach((option) => {
                findSelectedItem(option);
            });
        };
        if (value === "") {
            setSelectedItem({});
        }
        else {
            options === null || options === void 0 ? void 0 : options.forEach((option) => {
                findSelectedItem(option);
            });
        }
        if (!isOptionSet) {
            setSelectedItem({});
        }
    }, [value]);
    const includesDoubleQuotes = (activeKey) => {
        return activeKey.includes('"');
    };
    useEffect(() => {
        // data-focus-id shouldn’t have ”
        if (activeKey && !includesDoubleQuotes(activeKey)) {
            const intervalId = setInterval(() => {
                const node = document.querySelector(`[data-focus-id="${activeKey}"]`);
                if (node instanceof HTMLElement) {
                    const rect = node.getBoundingClientRect();
                    if (rect.x > 0) {
                        node.scrollIntoView({
                            behavior: "auto",
                            block: "nearest",
                            inline: "nearest",
                        });
                        clearInterval(intervalId);
                    }
                }
            }, 1);
        }
    }, [activeKey]);
    useEffect(() => {
        if (isSearchEnabled && searchInputRef) {
            setTimeout(() => {
                var _a;
                (_a = searchInputRef === null || searchInputRef === void 0 ? void 0 : searchInputRef.current) === null || _a === void 0 ? void 0 : _a.focus({ preventScroll: true });
            }, 100);
        }
    }, []);
    useEffect(() => {
        var _a;
        const scrollContainer = (_a = containerRef.current) === null || _a === void 0 ? void 0 : _a.querySelector("ul");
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
        scrollContainer === null || scrollContainer === void 0 ? void 0 : scrollContainer.addEventListener("scroll", onScroll);
        return () => {
            scrollContainer === null || scrollContainer === void 0 ? void 0 : scrollContainer.removeEventListener("scroll", onScroll);
        };
    }, [onScrollEnd]);
    const handleShortcuts = (pressedKeys) => {
        var _a;
        const shortcut = (_a = _first(pressedKeys)) !== null && _a !== void 0 ? _a : fallbackPressedKey;
        const matchedOption = findOptionByShortcut(options !== null && options !== void 0 ? options : [], shortcut);
        if (matchedOption) {
            const { option, keyPath } = matchedOption;
            if (option.disabled)
                return false;
            //Same as remaining code in onClick passed to Menu component.
            const clickedItem = {
                icon: option === null || option === void 0 ? void 0 : option.icon,
                key: option === null || option === void 0 ? void 0 : option.key,
                label: option === null || option === void 0 ? void 0 : option.label,
            };
            const { setSelectedItem, setIsActivated } = menuContextConsumer;
            setSelectedItem(clickedItem);
            if (setIsActivated) {
                setIsActivated(false);
            }
            /**
             * Can't we use onClick prop passed to Menu component?
             * No. Because, onClick is called with event, which contains original DOM event. This, is used to stop propagation in web-app.
             * Now, antd dropdown does not allow to trigger click on dropdown options from JS. So, we can't get the DOM event argument needed for the onClick function.
             * So, we are defining a custom handler, which will be passed from web-app.
             *
             * Why keyPath is passed?
             * event object returned by Menu component contains keyPath, key, item and domEvent. Out of these, domEvent is not available and item is not required, so we are passing rest of the things.
             * Reference: https://ant.design/components/menu#design-token
             */
            onShortcutPress === null || onShortcutPress === void 0 ? void 0 : onShortcutPress({ keyPath, key: option.key });
            return true;
        }
        return false;
    };
    useKeyboardShortcuts({
        areShortcutsEnabled: areShortcutsEnabledLocal,
        handleShortcuts,
    });
    const isOptionHasSearchText = (option, searchText) => {
        var _a, _b;
        return (((_a = option.label) === null || _a === void 0 ? void 0 : _a.toLocaleLowerCase().includes(searchText.toLocaleLowerCase())) ||
            ((_b = option.subText) === null || _b === void 0 ? void 0 : _b.toLocaleLowerCase().includes(searchText.toLocaleLowerCase())));
    };
    const getFilteredOptions = () => {
        if (options) {
            const _searchText = searchText.trim();
            if (_searchText.length) {
                let newOptions = [];
                options.forEach((option) => {
                    if (isOptionHasSearchText(option, _searchText))
                        newOptions.push(Object.assign({}, option));
                    else if (option.options) {
                        const filteredChildOptions = option.options.filter((childOption) => isOptionHasSearchText(childOption, _searchText));
                        filteredChildOptions.length &&
                            newOptions.push(Object.assign(Object.assign({}, option), { options: filteredChildOptions }));
                    }
                });
                return newOptions;
            }
            else {
                return options;
            }
        }
    };
    // When onSearchTextChange is provided, the parent handles filtering, so skip internal filtering
    const getComputedFilteredOptions = () => {
        if (onSearchTextChange) {
            return options;
        }
        if (searchText) {
            return getFilteredOptions();
        }
        return options;
    };
    const filteredOptions = getComputedFilteredOptions();
    const hasGroupItems = useMemo(() => {
        return options === null || options === void 0 ? void 0 : options.some((opt) => opt.isItemGroup);
    }, [options]);
    const staticOptionLabelRef = useRef(null);
    const staticOptionSubTextRef = useRef(null);
    const isStaticOptionTextWrapping = useTextWrappingDetection(staticOptionLabelRef, hasMultilineOptions, [staticOption === null || staticOption === void 0 ? void 0 : staticOption.label, hasMultilineOptions, staticOption]);
    const staticOptionShowTooltipOnLabel = useTooltipVisibilityObserver({
        elementRef: staticOptionLabelRef,
        dependencies: [staticOption === null || staticOption === void 0 ? void 0 : staticOption.label],
    });
    const staticOptionShowTooltipOnSubText = useTooltipVisibilityObserver({
        elementRef: staticOptionSubTextRef,
        dependencies: [staticOption === null || staticOption === void 0 ? void 0 : staticOption.subText],
    });
    const getMenuChildComponent = (item, nextOption, testId, index) => {
        var _a, _b, _c, _d;
        const isLast = options.length - 1 === index;
        const optionsLength = (_b = (_a = item.options) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0;
        if (item.isSubMenu) {
            const { isSubMenu, options, label, subText, customOverlay, customTestId } = item, subMenuProps = __rest(item, ["isSubMenu", "options", "label", "subText", "customOverlay", "customTestId"]);
            return (React.createElement(DropdownSubMenu, Object.assign({ hasMultilineOptions: hasMultilineOptions, itemTitleContainerStyle: itemTitleContainerStyle, title: label, subText: subText, size: size, "data-test-id": customTestId !== null && customTestId !== void 0 ? customTestId : getTestId({ testId, appendText: `submenu-${item.key}` }), getTooltipContainer: getTooltipContainer }, subMenuProps), (_c = item.options) === null || _c === void 0 ? void 0 :
                _c.map((option, idx) => {
                    var _a, _b;
                    if (option.isItemGroup) {
                        const titleClasses = cx("text-label", option.disabled ? "text-disabled" : "text-primary");
                        const subtextClasses = cx("text-body-s", option.disabled ? "text-disabled" : "text-secondary");
                        const groupHeader = option.label && (React.createElement(React.Fragment, null,
                            React.createElement("div", { className: titleClasses }, option.label),
                            option.subText && (React.createElement("div", { className: subtextClasses }, option.subText))));
                        return (React.createElement(DropdownMenuItemGroup, { key: option.key, title: groupHeader, className: `dropdown-v2-menu-${size}` }, (_a = option.options) === null || _a === void 0 ? void 0 :
                            _a.map((option, idx) => {
                                // get the component for the subMenu's child
                                return getMenuChildComponent(option, option.options && optionsLength > idx + 1
                                    ? option.options[idx + 1]
                                    : null, testId);
                            }),
                            item.options && ((_b = item.options) === null || _b === void 0 ? void 0 : _b.length) - 1 !== idx && (React.createElement(Divider, { className: "ant-dropdown-menu-item-divider", dsVersion: "2.0" }))));
                    }
                    else {
                        // get the component for the subMenu's child
                        return getMenuChildComponent(option, item.options && optionsLength > idx + 1
                            ? item.options[idx + 1]
                            : null, testId);
                    }
                }),
                customOverlay && React.createElement(RenderCustomOverlay, { overlay: customOverlay })));
        }
        else if (item.isDivider) {
            return (React.createElement(Divider, { className: "ant-dropdown-menu-item-divider", dsVersion: "2.0" }));
        }
        else if (item.isItemGroup) {
            const titleClasses = cx("text-label", item.disabled ? "text-disabled" : "text-primary");
            const subtextClasses = cx("text-body-s", item.disabled ? "text-disabled" : "text-secondary");
            const groupHeader = item.label && (React.createElement(React.Fragment, null,
                React.createElement("div", { className: titleClasses }, item.label),
                item.subText && React.createElement("div", { className: subtextClasses }, item.subText)));
            return (React.createElement(DropdownMenuItemGroup, { key: item.key, title: groupHeader }, (_d = item.options) === null || _d === void 0 ? void 0 :
                _d.map((option, idx) => {
                    // get the component for the subMenu's child
                    return getMenuChildComponent(option, item.options && optionsLength > idx + 1
                        ? item.options[idx + 1]
                        : null, testId);
                }),
                !isLast && (React.createElement(Divider, { className: "ant-dropdown-menu-item-divider", dsVersion: "2.0" }))));
        }
        else {
            return (React.createElement(DropdownMenuItem, { key: item.key, icon: item.icon, isDestructive: item.isDestructive, disabled: item.disabled, dropdownName: dropdownName, disabledTooltip: item.disabledTooltip, hasMultilineOptions: hasMultilineOptions, itemTitleContainerStyle: itemTitleContainerStyle, subText: item.subText, isArchived: item.isArchived, nextOption: nextOption, tooltipPlacement: item.tooltipPlacement, size: size, suffix: item.suffix, testId: testId, shortcut: item.shortcut, iconSize: item.iconSize, labelSuffix: item.labelSuffix, getTooltipContainer: getTooltipContainer, customTestId: item.customTestId, isMatchingTextEnabled: isMatchingTextEnabled, searchText: searchText }, item.label));
        }
    };
    const overlayClasses = cx("w-full rounded-2 border border-secondary bg-surface-primary-enabled dropdown-v2-overlay");
    const paddingBottom = (() => {
        if (staticOption && size === "medium") {
            return "pb-1";
        }
        return DropdownMenuPaddingBottomMap[size]; // the sizes have to be removed in the future as large/small size dropdown will be deprecated
    })();
    const menuClasses = cx("shadow-none dropdown-v2-menu", isSearchEnabled && "pt-0 rounded-bl-2 rounded-br-2", !isSearchEnabled && {
        "rounded-2": !staticOption,
        "rounded-t-2": staticOption,
    }, !showNoResultBanner && (filteredOptions === null || filteredOptions === void 0 ? void 0 : filteredOptions.length) === 0 && "hidden", !isSearchEnabled && PaddingTopDropdownMap[size], !hasGroupItems ? cx("overflow-auto") : "", paddingBottom, (filteredOptions === null || filteredOptions === void 0 ? void 0 : filteredOptions.length) === 0 && "!pb-0", className, `dropdown-v2-menu-${size}`);
    const renderLoaderOrNoResultLabel = () => {
        const noResultWrapperClasses = "flex flex-col justify-center items-center w-full text-center px-4 h-40 gap-2 text-secondary";
        if (loader) {
            return loader;
        }
        if (!showNoResultBanner)
            return null;
        const noResultsFound = (filteredOptions === null || filteredOptions === void 0 ? void 0 : filteredOptions.length) === 0;
        if (noResultsFound) {
            return (React.createElement("div", { className: noResultWrapperClasses },
                React.createElement(SearchOutlined, { variant: "subtle" }),
                React.createElement("div", { className: cx("flex flex-col max-w-[320px]") },
                    React.createElement("div", { className: NoResultTextSizeMap[size] }, noResultLabel),
                    React.createElement("div", { className: NoResultDescriptionSizeMap[size] }, noResultDescription))));
        }
        return null;
    };
    const renderStaticOption = () => {
        var _a;
        if (!staticOption)
            return null;
        const { isDestructive = false, disabled = false, disabledTooltip, // not used, tbd
        icon, key, label = "", subText = "", tooltipPlacement, // not used, tbd
        suffix, iconSize, labelSuffix, } = staticOption;
        const shouldHideTopDivider = !showNoResultBanner && filteredOptions && filteredOptions.length === 0;
        const staticOptionWrapperClasses = cx("flex flex-col mb-2", {
            "cursor-not-allowed": disabled,
            "mt-2": shouldHideTopDivider,
        });
        // Can't we directly Typecast the `icon` prop in the interface?
        //
        // Typecasting `icon` prop in the interface to `React.ReactElement<SystemIconProps | AvatarPropsV2>` will force
        // other components consuming Dropdown like BulkActionToolbar, Tabs, etc to pass only that specific type,
        // which they currently don't, they are accepting generic React.ReactElement.
        // Instead, we keep the prop flexible (`React.ReactElement`) and safely typecast it here.
        const prefixIcon = icon;
        const prefixDisplayName = (_a = prefixIcon === null || prefixIcon === void 0 ? void 0 : prefixIcon.type) === null || _a === void 0 ? void 0 : _a.displayName;
        // Determine the icon size based on the provided iconSize prop or subText length
        const computedIconSize = iconSize !== null && iconSize !== void 0 ? iconSize : (subText && subText.length > 0 ? "large" : "small");
        // Determine alignment based on subtext presence and text wrapping
        const hasSubText = !!subText && subText.length > 0;
        const shouldAlignToStart = hasSubText || (hasMultilineOptions && isStaticOptionTextWrapping);
        const staticOptionClasses = cx("w-full flex px-4 py-2 text-left", {
            "items-start": shouldAlignToStart,
            "items-center": !shouldAlignToStart,
        }, "bg-surface-primary-enabled", disabled && "pointer-events-none", {
            "hover:bg-surface-semantic-error": !disabled && isDestructive,
            "hover:bg-surface-primary-hover": !disabled && !isDestructive,
        });
        const iconClasses = cx("shrink-0", prefixDisplayName !== "Avatar"
            ? isDestructive && !disabled
                ? "icon-semantic-error"
                : disabled
                    ? "!icon-disabled"
                    : "group-hover/option:text-hover text-secondary"
            : "");
        const staticOptionTextClasses = cx("flex flex-col grow max-w-[320px] w-full", {
            "mr-3": suffix,
        });
        const titleClasses = cx("text-body", !hasMultilineOptions ? "truncate" : "whitespace-normal", {
            "text-placeholder": disabled,
            "text-semantic-error": !disabled && isDestructive,
            "text-primary": !disabled && !isDestructive,
        });
        const subTextClasses = cx("text-body-s", !hasMultilineOptions ? "truncate" : "whitespace-normal", {
            "text-placeholder": disabled,
            "text-secondary": !disabled,
        });
        const handleStaticOptionClick = (e) => {
            const { setSelectedItem, setIsActivated, selectedItem, triggerRef } = menuContextConsumer;
            setSelectedItem(selectedItem);
            if (setIsActivated) {
                setIsActivated(false);
            }
            onClick({
                key,
                keyPath: [key],
                domEvent: e,
            });
            if (triggerRef && "current" in triggerRef && triggerRef.current) {
                triggerRef.current.focus();
            }
        };
        const isMediumDropdown = size === "medium";
        const isAvatarPrefix = prefixDisplayName === "Avatar";
        const getPrefixSize = () => {
            if (isMediumDropdown && isAvatarPrefix) {
                const itemSize = computedIconSize === "large" ? "medium" : "xx-small";
                return itemSize;
            }
            return DropdownMenuToPrefixSizeMap[size];
        };
        const renderPrefix = () => {
            if (!prefixIcon || !isValidElement(prefixIcon))
                return;
            const iconElement = React.cloneElement(prefixIcon, {
                className: cx(iconClasses, disabled ? "opacity-40" : "opacity-100", {
                    "mr-2": isAvatarPrefix || !isMediumDropdown || computedIconSize === "small",
                }),
                size: getPrefixSize(),
            });
            // Avatar icons are rendered directly
            if (isAvatarPrefix)
                return iconElement;
            // Special case for medium dropdown with subtext needs container
            if (computedIconSize === "large" && isMediumDropdown) {
                return (React.createElement("div", { className: "flex p-2 mr-2 rounded-2 bg-surface-secondary-enabled" }, iconElement));
            }
            // Default rendering for all other icons
            return iconElement;
        };
        const isValidLabelSuffix = isValidElement(labelSuffix);
        const conditionalWrapperClasses = cx("flex gap-1", {
            "items-start": shouldAlignToStart,
            "items-center": !shouldAlignToStart,
        });
        return (React.createElement("div", { className: staticOptionWrapperClasses },
            !shouldHideTopDivider && (React.createElement(Divider, { dsVersion: "2.0", style: { marginTop: 0 } })),
            React.createElement("div", { className: staticOptionClasses, onClick: handleStaticOptionClick },
                renderPrefix(),
                React.createElement("div", { className: staticOptionTextClasses },
                    label.length > 0 && (React.createElement(ConditionalWrapper, { condition: isValidLabelSuffix, wrapper: (children) => (React.createElement("span", { className: conditionalWrapperClasses }, children)) },
                        React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, tooltip: label, placement: tooltipPlacement, visible: !disabled && staticOptionShowTooltipOnLabel, dsVersion: "2.0" },
                            React.createElement("div", { ref: staticOptionLabelRef, dir: "auto", className: titleClasses }, label)),
                        isValidLabelSuffix && labelSuffix)),
                    subText && subText.length > 0 && (React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, tooltip: subText, placement: tooltipPlacement, visible: !disabled && staticOptionShowTooltipOnSubText, dsVersion: "2.0" },
                        React.createElement("div", { ref: staticOptionSubTextRef, dir: "auto", className: subTextClasses }, subText)))),
                isValidElement(suffix) &&
                    React.cloneElement(suffix, {
                        disabled: disabled,
                    }))));
    };
    /**
     * Calculates the maximum height for grouped items within a container and the number of elements.
     *
     * @param {Element} child - The child element containing the group.
     * @param {number} maxHeightOfContainer - The current maximum height of the container.
     * @param {number} numberOfElements - The current number of elements.
     * @param {function} isDividerElement - A function to determine if an element is a divider.
     * @param {number} MAX_ELEMENTS_IN_OVERLAY - The maximum number of elements allowed in the overlay.
     * @returns {{ maxHeightOfContainer: number; numberOfElements: number }} - An object containing the updated maximum height of the container and the number of elements.
     */
    const maxHeightForGroupedItems = (child, maxHeightOfContainer, numberOfElements, isDividerElement, MAX_ELEMENTS_IN_OVERLAY) => {
        var _a, _b, _c;
        const initialNoOfElements = numberOfElements;
        const initialMaxHeight = maxHeightOfContainer;
        const group = child === null || child === void 0 ? void 0 : child.children;
        //If the group header is < 7th element, add the full height of the group header else add half of it
        if (numberOfElements < MAX_ELEMENTS_IN_OVERLAY) {
            maxHeightOfContainer += (_a = group[0]) === null || _a === void 0 ? void 0 : _a.clientHeight;
        }
        else {
            maxHeightOfContainer += ((_b = group[0]) === null || _b === void 0 ? void 0 : _b.clientHeight) / 2;
        }
        //Increment the element count for group header
        numberOfElements++;
        //Iterate through the elements in the group
        const groupChildren = _.toArray((_c = group[1]) === null || _c === void 0 ? void 0 : _c.children);
        for (const groupChild of groupChildren) {
            const isDivider = isDividerElement(groupChild);
            // Early return if we've exceeded the max elements
            if (numberOfElements > MAX_ELEMENTS_IN_OVERLAY) {
                break;
            }
            // Handle dividers if we haven't exceeded the max elements
            if (isDivider) {
                const dividerStyles = window.getComputedStyle(groupChild);
                // Add the height and margins of the divider
                maxHeightOfContainer +=
                    groupChild.clientHeight +
                        parseInt(dividerStyles.marginTop) +
                        parseInt(dividerStyles.marginBottom);
                continue;
            }
            // Handle regular elements
            if (numberOfElements < MAX_ELEMENTS_IN_OVERLAY) {
                // Add full height for elements below the max limit
                maxHeightOfContainer += groupChild.clientHeight;
            }
            else if (numberOfElements === MAX_ELEMENTS_IN_OVERLAY) {
                // Add half height for the element that exceeds the max limit
                maxHeightOfContainer += groupChild.clientHeight / 2;
            }
            // Increment the element count
            numberOfElements++;
        }
        // Calculate the number and total height of allowed elements in the group
        const numberOfAllowedElements = numberOfElements - initialNoOfElements;
        const allowedHeightOfGroup = maxHeightOfContainer - initialMaxHeight;
        return { allowedHeightOfGroup, numberOfAllowedElements };
    };
    /**
     * Calculates and sets the maximum height of the dropdown menu based on its child elements.
     *
     * @param {HTMLUListElement | undefined} menuList - The dropdown menu list element.
     * @param {OptionInterfaceV2[] | undefined} filteredOptions - The filtered options to be displayed in the dropdown.
     * @param {React.Dispatch<React.SetStateAction<string>>} setDropdownOverlayHeight - The state setter function to update the dropdown overlay height.
     *
     *
     * This function calculates the total height of the dropdown menu by summing the heights of the first 7 elements,
     * plus half the height of the 8th element to indicate that there are more items in the menu.
     * Additionally, the height of the divider is included in the total height calculation.
     */
    const maxHeightCalculator = (menuList, filteredOptions, setDropdownOverlayHeight) => {
        var _a;
        if (!menuList || !menuList.children)
            return;
        const children = Array.from(menuList.children);
        const computedStyles = window.getComputedStyle(menuList);
        // Calculate the total number of options (excluding dividers)
        const totalValidElements = (filteredOptions === null || filteredOptions === void 0 ? void 0 : filteredOptions.reduce((count, option) => {
            // Count each option as 1
            let optionCount = 1;
            // For group items, add the number of options inside
            if (option.isItemGroup && option.options) {
                optionCount += option.options.length; // Add options count to the existing 1 for the group header
            }
            // Don't count dividers
            if (option.isDivider) {
                optionCount = 0;
            }
            return count + optionCount;
        }, 0)) || 0;
        // If we know upfront we have more than max elements, set the flag
        const totalExceedsMax = totalValidElements > MAX_ELEMENTS_IN_OVERLAY;
        let numberOfElements = 0; // Number of logical elements (options) counted
        let maxHeightOfContainer = parseInt(computedStyles.paddingTop); // Initial height with padding
        const isDividerElement = (element) => element.classList.contains("ant-dropdown-menu-item-divider") ||
            element.classList.contains("ant-menu-item-divider");
        const isGroupElement = (element) => element.classList.contains("ant-menu-item-group") ||
            element.classList.contains("ant-dropdown-menu-item-group");
        // Process each element
        for (let i = 0; i < children.length; i++) {
            const child = children[i];
            // Check element type
            const isDivider = isDividerElement(child);
            const isGroup = isGroupElement(child);
            // Handle dividers first - they don't count toward element count but add to height
            if (isDivider) {
                const dividerStyles = window.getComputedStyle(child);
                maxHeightOfContainer +=
                    child.clientHeight +
                        parseInt(dividerStyles.marginTop) +
                        parseInt(dividerStyles.marginBottom);
                continue;
            }
            // If we've already reached or exceeded the max elements, add half height and break
            if (numberOfElements >= MAX_ELEMENTS_IN_OVERLAY) {
                if (isGroup) {
                    // For groups that exceed the limit, just show part of the header
                    maxHeightOfContainer += ((_a = child.children[0]) === null || _a === void 0 ? void 0 : _a.clientHeight) / 2;
                }
                else {
                    // For regular items, show half height
                    maxHeightOfContainer += child.clientHeight / 2;
                }
                break;
            }
            // Handle group items
            if (isGroup) {
                // Use the specialized function for grouped items
                const { allowedHeightOfGroup, numberOfAllowedElements } = maxHeightForGroupedItems(child, maxHeightOfContainer, numberOfElements, isDividerElement, MAX_ELEMENTS_IN_OVERLAY);
                // Update height and count from the result
                maxHeightOfContainer += allowedHeightOfGroup;
                numberOfElements += numberOfAllowedElements;
                // Break if we've exceeded max elements
                if (numberOfElements >= MAX_ELEMENTS_IN_OVERLAY) {
                    break;
                }
            }
            // Handle regular items
            else {
                maxHeightOfContainer += child.clientHeight;
                numberOfElements++;
            }
        }
        // Set the final height based on whether we know we have more elements than max
        const finalHeight = totalExceedsMax || numberOfElements > MAX_ELEMENTS_IN_OVERLAY
            ? `${maxHeightOfContainer}px`
            : "none";
        setDropdownOverlayHeight(finalHeight);
    };
    // Calculate the height of the dropdown overlay based on the number of options
    useEffect(() => {
        if ((options && options.length > 7) || hasGroupItems) {
            requestAnimationFrame(() => {
                var _a, _b;
                maxHeightCalculator((_b = (_a = menuRef.current) === null || _a === void 0 ? void 0 : _a.menu) === null || _b === void 0 ? void 0 : _b.list, filteredOptions, setMenuOverlayHeight);
            });
        }
    }, [options, hasGroupItems, filteredOptions]);
    const memoizedUniqueId = useMemo(() => {
        return `ds-dropdownmenu-${_.uniqueId()}`;
    }, []);
    const handleEventPropagation = (e) => {
        if (shouldStopPropagation) {
            e.stopPropagation();
        }
    };
    const getOverlayHeight = () => {
        if (overlayHeight !== "none") {
            return overlayHeight;
        }
        return menuOverlayHeight;
    };
    const handleSearchTextChange = (text) => {
        if (onSearchTextChange) {
            onSearchTextChange(text);
            return;
        }
        setSearchText(text);
    };
    return (React.createElement("div", { "data-ds-version": "2.0", onClick: (e) => {
            handleEventPropagation(e);
        }, role: "dialog", "aria-modal": "true", id: memoizedUniqueId, ref: containerRef, className: overlayClasses, style: elevations["elevation-2B"], onKeyUp: (e) => {
            handleEventPropagation(e);
            e.preventDefault();
        }, onKeyDown: (e) => {
            if (e.key === "Escape")
                return;
            if (e.key === "Tab") {
                if (!e.shiftKey || !isSearchEnabled) {
                    return;
                }
                else {
                    e.stopPropagation();
                }
            }
            handleEventPropagation(e);
            if (e.key === "Enter") {
                // Issue - When options are traversed using arrow keys and enter is pressed, the dropdown closes and opens again
                // Solution - Prevent default
                e.preventDefault();
            }
        } },
        isSearchEnabled && (React.createElement(React.Fragment, null,
            React.createElement("div", { className: `rounded-2 ${PaddingTopDropdownMap[size]}`, onKeyDown: (e) => {
                    if (e.key === "Tab") {
                        // Handle shift of focus from SearchInput to Dropdown menu
                        e.stopPropagation();
                        if (value)
                            setActiveKey(value);
                    }
                } },
                React.createElement(SearchInput, { ref: searchInputRef, isDropdownSearch: true, size: size, value: searchText, onChange: handleSearchTextChange, placeholder: placeholder, testId: getTestId({ testId, appendText: "dropdown-menu" }), dsVersion: "2.0" })),
            React.createElement(Divider, { dsVersion: "2.0" }))),
        React.createElement(Menu, Object.assign({}, rest, { openKeys: openKeys, onOpenChange: (openKeys) => {
                // React 18 will merge mouse event which means we open key will not sync, that's why using `flushSync`
                // ref: https://github.com/ant-design/ant-design/issues/38818
                flushSync(() => {
                    setOpenKeys(openKeys);
                });
            }, style: Object.assign(Object.assign({}, style), { maxHeight: getOverlayHeight(), overflowY: "auto" }), expandIcon: React.createElement(ChevronRightOutlined, { size: DropdownMenuToPrefixSizeMap[size], variant: "subtle" }), className: menuClasses, triggerSubMenuAction: triggerSubmenuOnClick ? "click" : "hover", getPopupContainer: (e) => document.getElementById(memoizedUniqueId), onClick: (e) => {
                const clickedOption = getOption(options, e.keyPath);
                const clickedItem = {
                    icon: clickedOption === null || clickedOption === void 0 ? void 0 : clickedOption.icon,
                    key: clickedOption === null || clickedOption === void 0 ? void 0 : clickedOption.key,
                    label: clickedOption === null || clickedOption === void 0 ? void 0 : clickedOption.label,
                };
                const { setSelectedItem, setIsActivated, triggerRef } = menuContextConsumer;
                setSelectedItem(clickedItem);
                if (setIsActivated) {
                    setIsActivated(false);
                }
                onClick(e);
                if (triggerRef && "current" in triggerRef && triggerRef.current) {
                    triggerRef.current.focus();
                }
            }, ref: menuRef }),
            options
                ? filteredOptions === null || filteredOptions === void 0 ? void 0 : filteredOptions.map((option, index) => {
                    var _a;
                    return getMenuChildComponent(option, filteredOptions[index + 1] ? filteredOptions[index + 1] : null, (_a = getTestId({ testId, appendText: "dropdown-item" })) !== null && _a !== void 0 ? _a : "", index);
                })
                : children,
            isValidElement(infiniteScrollLoader) && infiniteScrollLoader),
        renderLoaderOrNoResultLabel(),
        renderStaticOption()));
}
//# sourceMappingURL=DropdownMenu.js.map
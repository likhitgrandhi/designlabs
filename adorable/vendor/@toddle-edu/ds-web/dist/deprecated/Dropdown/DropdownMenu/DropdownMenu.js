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
import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Menu } from "antd";
import { DropdownSubMenu } from "../DropdownSubMenu/DropdownSubMenu";
import { DropdownMenuItem } from "../DropdownMenuItem/DropdownMenuItem";
import cx from "classnames";
import MenuContext from "../../../components/Dropdown/context/MenuContext";
import { ChevronRightOutlined } from "@toddle-edu/ds-icons";
import { noop, getTestId } from "../../../Utils/commonHelpers";
import { SearchInput } from "../../SearchInput";
import { Divider } from "../../../components/Divider";
import { elevations } from "@toddle-edu/ds-theme";
import { useDSContext, useTranslation } from "../../../Utils/DSContext";
import { DropdownMenu as DropdownMenuV2, } from "../../../components/Dropdown";
import _ from "lodash";
const DropdownMenuItemGroup = Menu.ItemGroup;
const MAX_ELEMENTS_IN_OVERLAY = 7;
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
function DropdownMenu(props) {
    var _a, _b;
    const menuContextConsumer = useContext(MenuContext);
    const searchInputRef = useRef(null);
    const containerRef = useRef(null);
    const menuRef = useRef(null);
    const [searchText, setSearchText] = useState("");
    const t = useTranslation(props.lang);
    const onSearch = (searchValue) => {
        setSearchText(searchValue);
    };
    const { children, onClick = noop, options, showSelection = false, className, dropdownName = "dropdownMenu", selectionType = "tick", style = {}, testId = "", value = "", shouldStopPropagation = false, hasMultilineOptions = false, itemTitleContainerStyle = {}, isSearchEnabled = false, noResultLabel = t("no_result"), onSearchTextChange = onSearch, loader, activeKey: activekey, focusOverlay, isVisible, triggerSubmenuOnClick = false, placeholder = t("search"), overlayHeight = "none" } = props, rest = __rest(props, ["children", "onClick", "options", "showSelection", "className", "dropdownName", "selectionType", "style", "testId", "value", "shouldStopPropagation", "hasMultilineOptions", "itemTitleContainerStyle", "isSearchEnabled", "noResultLabel", "onSearchTextChange", "loader", "activeKey", "focusOverlay", "isVisible", "triggerSubmenuOnClick", "placeholder", "overlayHeight"]);
    const [activeKey, setActiveKey] = useState((_b = (_a = props.activeKey) !== null && _a !== void 0 ? _a : value) !== null && _b !== void 0 ? _b : undefined);
    const [openKeys, setOpenKeys] = useState([]);
    const [menuOverlayHeight, setMenuOverlayHeight] = useState("");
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
    const filteredOptions = searchText ? getFilteredOptions() : options;
    const hasGroupItems = useMemo(() => {
        return options === null || options === void 0 ? void 0 : options.some((opt) => opt.isItemGroup);
    }, [options]);
    const getMenuChildComponent = (item, nextOption, testId, index) => {
        var _a, _b, _c, _d;
        const isLast = options.length - 1 === index;
        const optionsLength = (_b = (_a = item.options) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0;
        if (item.isSubMenu) {
            const { isSubMenu, options, label, subText, customOverlay, customTestId } = item, subMenuProps = __rest(item, ["isSubMenu", "options", "label", "subText", "customOverlay", "customTestId"]);
            return (React.createElement(DropdownSubMenu, Object.assign({ hasMultilineOptions: hasMultilineOptions, itemTitleContainerStyle: itemTitleContainerStyle, title: label, subText: subText, "data-test-id": customTestId !== null && customTestId !== void 0 ? customTestId : getTestId({ testId, appendText: `submenu-${item.key}` }) }, subMenuProps), (_c = item.options) === null || _c === void 0 ? void 0 :
                _c.map((option, idx) => {
                    var _a, _b;
                    if (option.isItemGroup) {
                        return (React.createElement(DropdownMenuItemGroup, { key: option.key, title: option.label }, (_a = option.options) === null || _a === void 0 ? void 0 :
                            _a.map((option, idx) => {
                                // get the component for the subMenu's child
                                return getMenuChildComponent(option, option.options && optionsLength > idx + 1
                                    ? option.options[idx + 1]
                                    : null, testId);
                            }),
                            item.options && ((_b = item.options) === null || _b === void 0 ? void 0 : _b.length) - 1 !== idx && (React.createElement(Divider, { className: "my-2" }))));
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
            return React.createElement(Divider, Object.assign({ className: "my-2" }, item));
        }
        else if (item.isItemGroup) {
            return (React.createElement(DropdownMenuItemGroup, { key: item.key, title: item.label }, (_d = item.options) === null || _d === void 0 ? void 0 :
                _d.map((option, idx) => {
                    // get the component for the subMenu's child
                    return getMenuChildComponent(option, item.options && optionsLength > idx + 1
                        ? item.options[idx + 1]
                        : null, testId);
                }),
                !isLast && React.createElement(Divider, { className: "my-2" })));
        }
        else {
            return (React.createElement(DropdownMenuItem, { key: item.key, icon: item.icon, isDestructive: item.isDestructive, disabled: item.disabled, dropdownName: dropdownName, disabledTooltip: item.disabledTooltip, hasMultilineOptions: hasMultilineOptions, itemTitleContainerStyle: itemTitleContainerStyle, subText: item.subText, isArchived: item.isArchived, nextOption: nextOption, tooltipPlacement: item.tooltipPlacement, suffix: item.suffix, testId: testId, customTestId: item.customTestId }, item.label));
        }
    };
    const overlayClasses = "rounded-2 border border-borderSubtle bg-white";
    const menuClasses = cx("shadow-none overflow-auto", isSearchEnabled ? "pt-0 rounded-bl-2 rounded-br-2" : "py-2 rounded-2", className);
    const noResultLabelClasses = "text-subtitle-2 pt-3 pb-4 px-4 text-textSubtle flex justify-center";
    const renderLoaderOrNoResultLabel = () => {
        if (loader) {
            return loader;
        }
        const noResultsFound = (filteredOptions === null || filteredOptions === void 0 ? void 0 : filteredOptions.length) === 0;
        if (noResultsFound) {
            return React.createElement("div", { className: noResultLabelClasses }, noResultLabel);
        }
        return null;
    };
    /**
     * Calculates the maximum height for grouped items within a container and the number of elements.
     *
     * @param {Element} child - The child element containing the group.
     * @param {number} maxHeightOfContainer - The current maximum height of the container.
     * @param {number} numberOfElements - The current number of elements.
     * @param {function} isDividerElement - A function to determine if an element is a divider.
     * @param {number} maxElementsInOverlay - The maximum number of elements allowed in the overlay.
     * @returns {{ maxHeightOfContainer: number; numberOfElements: number }} - An object containing the updated maximum height of the container and the number of elements.
     */
    const maxHeightForGroupedItems = (child, maxHeightOfContainer, numberOfElements, isDividerElement, maxElementsInOverlay) => {
        var _a, _b, _c;
        const initialNoOfElements = numberOfElements;
        const initialMaxHeight = maxHeightOfContainer;
        const group = child === null || child === void 0 ? void 0 : child.children;
        //If the group header is < 7th element, add the full height of the group header else add half of it
        if (numberOfElements < maxElementsInOverlay) {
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
            if (numberOfElements > maxElementsInOverlay) {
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
            if (numberOfElements < maxElementsInOverlay) {
                // Add full height for elements below the max limit
                maxHeightOfContainer += groupChild.clientHeight;
            }
            else if (numberOfElements === maxElementsInOverlay) {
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
     * @param {OptionInterface[] | undefined} filteredOptions - The filtered options to be displayed in the dropdown.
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
            // Handle dividers - they don't count toward element count but add to height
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
    return (React.createElement("div", { "data-ds-version": "1.0", onClick: (e) => {
            handleEventPropagation(e);
        }, id: memoizedUniqueId, ref: containerRef, role: "dialog", "aria-modal": "true", className: overlayClasses, style: elevations["elevation-2B"], onKeyUp: (e) => {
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
            React.createElement("div", { className: "p-4 rounded-2", onKeyDown: (e) => {
                    if (e.key === "Tab") {
                        // Handle shift of focus from SearchInput to Dropdown menu
                        e.stopPropagation();
                        if (value)
                            setActiveKey(value);
                    }
                } },
                React.createElement(SearchInput, { ref: searchInputRef, size: "medium", onChange: onSearchTextChange, placeholder: placeholder, testId: getTestId({ testId, appendText: "dropdown-menu" }) })),
            React.createElement(Divider, null))),
        React.createElement(Menu, Object.assign({}, rest, { openKeys: openKeys, onOpenChange: (openKeys) => {
                // React 18 will merge mouse event which means we open key will not sync, that's why using `flushSync`
                // ref: https://github.com/ant-design/ant-design/issues/38818
                flushSync(() => {
                    setOpenKeys(openKeys);
                });
            }, style: Object.assign(Object.assign({}, style), { maxHeight: getOverlayHeight(), overflowY: "auto" }), expandIcon: React.createElement(ChevronRightOutlined, { variant: "subtle" }), className: menuClasses, triggerSubMenuAction: triggerSubmenuOnClick ? "click" : "hover", getPopupContainer: (e) => document.getElementById(memoizedUniqueId), onClick: (e) => {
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
            }, ref: menuRef }), options
            ? filteredOptions === null || filteredOptions === void 0 ? void 0 : filteredOptions.map((option, index) => {
                var _a;
                return getMenuChildComponent(option, filteredOptions[index + 1] ? filteredOptions[index + 1] : null, (_a = getTestId({ testId, appendText: "dropdown-item" })) !== null && _a !== void 0 ? _a : "", index);
            })
            : children),
        renderLoaderOrNoResultLabel()));
}
const DropdownMenuSelector = (props) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    if (finalDsVersion === "2.0") {
        return React.createElement(DropdownMenuV2, Object.assign({}, rest));
    }
    return React.createElement(DropdownMenu, Object.assign({}, rest));
};
export { DropdownMenuSelector as DropdownMenu };
//# sourceMappingURL=DropdownMenu.js.map
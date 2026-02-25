import React, { useState, useRef, useEffect, useMemo, useCallback, } from "react";
import _ from "lodash";
import cx from "classnames";
import { TickSmallOutlined, SearchOutlined, UploadOutlined, } from "@toddle-edu/ds-icons";
import { NoSearchResultsIllustration } from "@toddle-edu/ds-theme";
import { TextInput } from "../../../deprecated/TextInput";
import { Tooltip } from "../../../deprecated/Tooltip";
import { Button } from "../../../deprecated/Button";
import { UploadIconModal } from "../UploadIconModal";
import { Label } from "../../Label";
import { SkeletonLoader } from "../../SkeletonLoader";
import { colorPalette, defaultIcons, convertSVGStringToReactElement, } from "../utils";
import { getTestId } from "../../../Utils/commonHelpers";
/**
 * This grid gap variable does not changes the gap between icons,
 * it is only used for scroll calculations
 * Update the gap in the gridClasses variable as well when changing this value
 * */
const GRID_GAP = 6;
export const IconPickerMenu = (props) => {
    const { acronymText, allowAcronym, allowCustomIconUpload = false, customIcons = [], hasOpenModalRef, areCustomIconsLoading = false, customIconsLoader, onChange = () => { }, onCustomIconSave = () => { }, selectedColor, selectedIcon, testId, } = props;
    // Refs
    const searchInputRef = useRef(null);
    const gridRef = useRef(null);
    const colorPaletteRef = useRef(null);
    const lastInteractionWasKeyboard = useRef(false);
    const defaultColor = colorPalette[0].color;
    // Internal state for uncontrolled mode
    const [internalSelectedColor, setInternalSelectedColor] = useState(selectedColor || defaultColor);
    const [internalAcronymValue, setInternalAcronymValue] = useState(acronymText || "");
    // UI state
    const [searchQuery, setSearchQuery] = useState("");
    const [virtualFocusIndex, setVirtualFocusIndex] = useState(-1);
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [focusedColorIndex, setFocusedColorIndex] = useState(-1);
    const [isKeyboardNavigatingIcons, setIsKeyboardNavigatingIcons] = useState(false);
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
    // Derived values: use controlled values if provided, otherwise use internal state
    const currentSelectedColor = selectedColor && selectedColor.length > 0
        ? selectedColor
        : internalSelectedColor || defaultColor;
    const currentAcronymValue = acronymText !== null && acronymText !== void 0 ? acronymText : internalAcronymValue;
    const handleChange = (color) => {
        // Update internal state only if not controlled
        setInternalSelectedColor((prev) => selectedColor === undefined ? color : prev);
        // Determine the correct data structure based on current state
        const hasAcronym = currentAcronymValue && currentAcronymValue.length > 0;
        if (hasAcronym) {
            onChange({
                type: "acronym",
                acronymText: currentAcronymValue,
                color: color,
            });
            return;
        }
        // Only emit icon if it has valid icon data (not loading or missing)
        if (selectedIcon === null || selectedIcon === void 0 ? void 0 : selectedIcon.icon) {
            onChange({
                type: "icon",
                icon: {
                    name: selectedIcon.name,
                    icon: selectedIcon.icon,
                },
                color: color,
            });
            return;
        }
        onChange({
            type: "color",
            color: color,
        });
    };
    // Sync controlled props with internal state when they change
    useEffect(() => {
        setInternalSelectedColor((prev) => selectedColor !== undefined && selectedColor.length > 0
            ? selectedColor
            : prev);
    }, [selectedColor]);
    useEffect(() => {
        setInternalAcronymValue((prev) => acronymText !== null && acronymText !== void 0 ? acronymText : prev);
    }, [acronymText]);
    // Track keyboard vs mouse interactions
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Tab") {
                lastInteractionWasKeyboard.current = true;
            }
        };
        const handleMouseDown = () => {
            lastInteractionWasKeyboard.current = false;
        };
        document.addEventListener("keydown", handleKeyDown);
        document.addEventListener("mousedown", handleMouseDown);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.removeEventListener("mousedown", handleMouseDown);
        };
    }, []);
    /**
     * Handles icon selection and converts custom icons (SVG strings) to React elements
     * This ensures consistent return type - all icons are returned as React.ReactNode
     */
    const handleIconSelect = (iconProp) => {
        // Don't allow selection of loading icons or icons without icon data
        if (iconProp.isLoading || !iconProp.icon)
            return;
        // Clear acronym when icon is selected
        setInternalAcronymValue((prev) => (acronymText === undefined ? "" : prev));
        // Convert custom icon (SVG string) to React element if needed
        let iconToReturn = iconProp.icon;
        if (typeof iconProp.icon === "string") {
            // Convert SVG string to React element without applying color
            // The color will be applied via CSS when rendering
            const converted = convertSVGStringToReactElement(iconProp.icon);
            if (converted) {
                iconToReturn = converted;
            }
        }
        onChange({
            type: "icon",
            icon: {
                name: iconProp.name,
                icon: iconToReturn,
            },
            color: currentSelectedColor,
        });
    };
    const getIconId = (index) => `icon-option-${index}`;
    const handleSearchInputKeyDown = (event) => {
        if (!combinedFilteredList || combinedFilteredList.length === 0)
            return;
        const gridColumns = 9;
        const totalItems = combinedFilteredList.length;
        const customIconsCount = filteredCustomIcons.length;
        let newIndex;
        switch (event.key) {
            case "ArrowRight":
                newIndex = isKeyboardNavigatingIcons
                    ? Math.min(virtualFocusIndex + 1, totalItems - 1)
                    : virtualFocusIndex;
                break;
            case "ArrowLeft":
                newIndex = isKeyboardNavigatingIcons
                    ? Math.max(virtualFocusIndex - 1, 0)
                    : virtualFocusIndex;
                break;
            case "ArrowDown": {
                if (!isKeyboardNavigatingIcons) {
                    newIndex = virtualFocusIndex;
                    break;
                }
                const potentialNewIndex = virtualFocusIndex + gridColumns;
                // Check if we're in custom icons section
                if (virtualFocusIndex < customIconsCount) {
                    // Moving down within or from custom icons
                    if (potentialNewIndex < customIconsCount) {
                        // Still within custom icons
                        newIndex = potentialNewIndex;
                    }
                    else {
                        // Moving from custom icons to toddle icons
                        const currentColumn = virtualFocusIndex % gridColumns;
                        const toddleIconsStartIndex = customIconsCount;
                        // Try to land in the same column in toddle icons
                        const targetIndex = toddleIconsStartIndex + currentColumn;
                        if (targetIndex < totalItems) {
                            newIndex = targetIndex;
                        }
                        else {
                            // If that column doesn't exist in first row of toddle icons,
                            // go to the last icon in toddle icons
                            newIndex = totalItems - 1;
                        }
                    }
                }
                else {
                    // Moving down within toddle icons
                    newIndex = Math.min(potentialNewIndex, totalItems - 1);
                }
                break;
            }
            case "ArrowUp": {
                if (!isKeyboardNavigatingIcons) {
                    newIndex = virtualFocusIndex;
                    break;
                }
                const potentialNewIndex = virtualFocusIndex - gridColumns;
                // Check if we're in toddle icons section
                if (virtualFocusIndex >= customIconsCount) {
                    // Moving up within or from toddle icons
                    if (potentialNewIndex >= customIconsCount) {
                        // Still within toddle icons
                        newIndex = potentialNewIndex;
                    }
                    else {
                        // Moving from toddle icons to custom icons
                        const currentColumn = (virtualFocusIndex - customIconsCount) % gridColumns;
                        // Find the target icon by searching backwards from the desired column
                        // Start from the last possible row and work backwards
                        const customIconsRows = Math.ceil(customIconsCount / gridColumns);
                        // Search from last row upwards to find an icon in the same column
                        let targetIndex = -1;
                        for (let row = customIconsRows - 1; row >= 0; row--) {
                            const candidateIndex = row * gridColumns + currentColumn;
                            if (candidateIndex < customIconsCount) {
                                targetIndex = candidateIndex;
                                break;
                            }
                        }
                        if (targetIndex >= 0) {
                            newIndex = targetIndex;
                        }
                        else {
                            // Fallback to last icon (shouldn't happen in practice)
                            newIndex = customIconsCount - 1;
                        }
                    }
                }
                else {
                    // Moving up within custom icons
                    newIndex = Math.max(potentialNewIndex, 0);
                }
                break;
            }
            case "Enter":
                event.preventDefault();
                if (virtualFocusIndex >= 0 && virtualFocusIndex < totalItems) {
                    handleIconSelect(combinedFilteredList[virtualFocusIndex]);
                }
                return;
            default:
                return;
        }
        event.preventDefault();
        setIsKeyboardNavigatingIcons(true);
        setVirtualFocusIndex(newIndex);
        scrollFocusedIconIntoView(newIndex);
    };
    // Handle keyboard navigation within color palette
    const handleColorPaletteKeyDown = (event, currentIndex) => {
        let nextIndex;
        switch (event.key) {
            case "ArrowRight":
                nextIndex = (currentIndex + 1) % colorPalette.length;
                break;
            case "ArrowLeft":
                nextIndex =
                    (currentIndex - 1 + colorPalette.length) % colorPalette.length;
                break;
            case "Enter":
            case " ":
                event.preventDefault();
                handleChange(colorPalette[currentIndex].color);
                return;
            default:
                return;
        }
        event.preventDefault();
        setFocusedColorIndex(nextIndex);
        if (colorPaletteRef.current) {
            const nextColorElement = colorPaletteRef.current.children[nextIndex];
            nextColorElement === null || nextColorElement === void 0 ? void 0 : nextColorElement.focus();
        }
    };
    // Filter custom icons based on search query
    const filteredCustomIcons = useMemo(() => {
        const trimmedQuery = searchQuery.trim();
        const icons = customIcons || [];
        return trimmedQuery
            ? icons.filter((icon) => icon.name.toLowerCase().includes(trimmedQuery.toLowerCase()))
            : icons;
    }, [customIcons, searchQuery]);
    const filteredIconList = useMemo(() => {
        const trimmedQuery = searchQuery.trim();
        if (!trimmedQuery)
            return defaultIcons || [];
        return ((defaultIcons === null || defaultIcons === void 0 ? void 0 : defaultIcons.filter((icon) => icon.name.toLowerCase().includes(trimmedQuery.toLowerCase()))) || []);
    }, [searchQuery]);
    // Combined list for navigation (custom icons first, then default icons)
    // Only include selectable icons (not loading) for keyboard navigation
    const combinedFilteredList = useMemo(() => {
        const selectableCustomIcons = filteredCustomIcons.filter((icon) => !icon.isLoading && icon.icon);
        return [...selectableCustomIcons, ...filteredIconList];
    }, [filteredCustomIcons, filteredIconList]);
    // Maps each custom icon's position in filteredCustomIcons to its keyboard navigation index
    // Loading icons get -1 (not navigable), selectable icons get sequential indices (0, 1, 2...)
    const customIconNavigationIndices = useMemo(() => {
        let navIndex = -1;
        return filteredCustomIcons.map((icon) => {
            if (!icon.isLoading && icon.icon) {
                navIndex++;
                return navIndex;
            }
            return -1; // Not navigable (loading or missing icon)
        });
    }, [filteredCustomIcons]);
    // Total count of selectable custom icons
    // Used to calculate navigation indices for custom icons (each custom icon index = selectableCustomIconsCount + position)
    const selectableCustomIconsCount = useMemo(() => {
        return customIconNavigationIndices.filter((idx) => idx !== -1).length;
    }, [customIconNavigationIndices]);
    // Function to scroll the focused icon into view
    const scrollFocusedIconIntoView = useCallback((focusIndex) => {
        if (!gridRef.current || focusIndex < 0)
            return;
        const gridElement = gridRef.current;
        // Find the focused icon element using data-icon-index attribute
        const focusedElement = gridElement.querySelector(`[data-icon-index="${focusIndex}"]`);
        if (!focusedElement)
            return;
        const containerRect = gridElement.getBoundingClientRect();
        const elementRect = focusedElement.getBoundingClientRect();
        // Check if element is outside the visible area
        if (elementRect.top < containerRect.top) {
            // Element is above the visible area, scroll up to show the element
            // Add gap to provide visual spacing
            const scrollTop = gridElement.scrollTop +
                (elementRect.top - containerRect.top) -
                GRID_GAP;
            gridElement.scroll({ top: scrollTop, behavior: "auto" });
            return;
        }
        if (elementRect.bottom > containerRect.bottom) {
            // Element is below the visible area, scroll down
            // Add gap to provide visual spacing
            const scrollTop = gridElement.scrollTop +
                (elementRect.bottom - containerRect.bottom) +
                GRID_GAP;
            gridElement.scroll({ top: scrollTop, behavior: "auto" });
        }
    }, []);
    useEffect(() => {
        setVirtualFocusIndex(() => {
            // When search query changes or filtered list changes
            if (!combinedFilteredList || combinedFilteredList.length === 0) {
                return -1;
            }
            // If there's a selected icon, try to find it in the combined list
            const selectedIconIndex = selectedIcon
                ? combinedFilteredList.findIndex((icon) => icon.name === selectedIcon.name)
                : -1;
            // Set virtual focus to selected icon if found, otherwise first icon
            const initialIndex = Math.max(selectedIconIndex, 0);
            // Scroll selected icon into view if it exists
            if (selectedIconIndex >= 0) {
                scrollFocusedIconIntoView(selectedIconIndex);
            }
            return initialIndex;
        });
    }, [searchQuery, selectedIcon, scrollFocusedIconIntoView]);
    const handleIconClick = (icon, clickedIndex) => {
        handleIconSelect(icon);
        // Set virtual focus to clicked icon's position instead of resetting
        setVirtualFocusIndex(clickedIndex);
        setIsKeyboardNavigatingIcons(false);
        // Refocus search input
        if (searchInputRef.current) {
            searchInputRef.current.focus();
        }
    };
    const handleSearchChange = (value) => {
        setSearchQuery(value);
    };
    // Helper function to apply color to SVG icons
    const applyColorToIcon = (iconElement, color) => {
        var _a;
        if (React.isValidElement(iconElement)) {
            return React.cloneElement(iconElement, {
                style: Object.assign({ color: color }, (_a = iconElement.props) === null || _a === void 0 ? void 0 : _a.style),
                size: "xx-small",
            });
        }
        return iconElement;
    };
    const colorIconClasses = cx("w-4 h-4 rounded-0.5 flex justify-center items-center");
    const handleAcronymChange = (event) => {
        const value = event.target.value;
        // Only allow up to 2 characters
        if (value.length > 2)
            return;
        const upperCaseValue = value.toUpperCase();
        // Update internal state only if not controlled
        setInternalAcronymValue((prev) => acronymText === undefined ? upperCaseValue : prev);
        // Determine the correct data structure based on acronym value
        if (upperCaseValue.length > 0) {
            onChange({
                type: "acronym",
                acronymText: upperCaseValue,
                color: currentSelectedColor,
            });
            return;
        }
        // If acronym is cleared, return empty state
        onChange({
            type: "color",
            color: currentSelectedColor,
        });
    };
    const handleUploadModalClose = () => {
        if (hasOpenModalRef)
            hasOpenModalRef.current = false;
        setIsUploadModalOpen(false);
    };
    const handleCustomIconSave = (data) => {
        onCustomIconSave === null || onCustomIconSave === void 0 ? void 0 : onCustomIconSave(data);
        if (hasOpenModalRef)
            hasOpenModalRef.current = false;
    };
    const renderAcronym = () => {
        return (React.createElement("div", { className: "px-4" },
            React.createElement(TextInput, { dsVersion: "2.0", size: "medium", label: "Add an acronym", subText: "Limited to 2 characters", placeholder: "Type here", value: currentAcronymValue, onChange: handleAcronymChange, maxLength: 2, testId: getTestId({
                    testId,
                    appendText: "acronym",
                }) })));
    };
    const renderCustomIcon = (icon) => {
        // Only render if icon is present (loading icons are handled separately)
        if (!icon.icon) {
            return null;
        }
        const isCustomIconReactElement = React.isValidElement(icon.icon);
        if (isCustomIconReactElement) {
            return React.cloneElement(icon.icon, {
                className: "w-5 h-5",
                style: {
                    color: currentSelectedColor,
                },
            });
        }
        if (typeof icon.icon === "string") {
            return (React.createElement("div", { className: "customIcon w-5 h-5 flex items-center justify-center", style: { color: currentSelectedColor }, dangerouslySetInnerHTML: {
                    __html: icon.icon,
                } }));
        }
        return null;
    };
    const DivElement = "div";
    const gridClasses = "grid grid-cols-9 gap-1.5";
    return (React.createElement("div", { className: "flex flex-col min-h-0" },
        React.createElement("div", { ref: colorPaletteRef, className: "iconPickerColorStrip flex justify-between px-4 pb-3 pt-4", "aria-label": "Select icon color" }, colorPalette.map((color, index) => {
            const isSelected = color.color === currentSelectedColor;
            const isFocused = focusedColorIndex === index;
            const shouldBeFocusable = isSelected || isFocused;
            const colorDropClasses = cx("flex items-center justify-center border-1 focus-visible:outline-offset-1 rounded-1 hover:border-hover cursor-pointer", isSelected ? "border-selected" : "border-transparent");
            return (React.createElement(Tooltip, { dsVersion: "2.0", tooltip: color.name, key: color.color },
                React.createElement(DivElement, { className: colorDropClasses, style: {
                        padding: 1,
                    }, onClick: () => handleChange(color.color), onKeyDown: (e) => handleColorPaletteKeyDown(e, index), onFocus: () => setFocusedColorIndex(index), onBlur: () => setFocusedColorIndex(-1), tabIndex: shouldBeFocusable ? 0 : -1, "aria-checked": isSelected, "aria-label": color.name, "data-test-id": getTestId({
                        testId,
                        appendText: `color-${color.name.toLowerCase()}`,
                    }), role: "checkbox" },
                    React.createElement("div", { className: colorIconClasses, style: {
                            backgroundColor: color.color,
                        } }, isSelected && (React.createElement(TickSmallOutlined, { variant: "on", size: "xxx-small" }))))));
        })),
        allowAcronym && renderAcronym(),
        React.createElement("div", { className: cx("flex flex-col px-4 pb-3 gap-1", allowAcronym && "pt-3") },
            React.createElement(Label, { label: "Select icon" }),
            React.createElement(TextInput, { autoFocus: true, autoComplete: "off", dsVersion: "2.0", size: "medium", placeholder: "Search..", ref: searchInputRef, value: searchQuery, onChange: (e) => handleSearchChange(e.target.value), onKeyDown: handleSearchInputKeyDown, onFocus: () => {
                    setIsSearchFocused(true);
                    setIsKeyboardNavigatingIcons(lastInteractionWasKeyboard.current);
                    // Only set virtual focus if not already set
                    // This preserves the selected icon's position
                    setVirtualFocusIndex((prev) => {
                        if (prev !== -1 ||
                            !combinedFilteredList ||
                            combinedFilteredList.length === 0) {
                            return prev;
                        }
                        const selectedIconIndex = selectedIcon
                            ? combinedFilteredList.findIndex((icon) => icon.name === selectedIcon.name)
                            : -1;
                        return Math.max(selectedIconIndex, 0);
                    });
                }, onBlur: () => {
                    setIsSearchFocused(false);
                    setIsKeyboardNavigatingIcons(false);
                    // Don't reset virtualFocusIndex here - maintain the last focused icon
                }, leadingIcon: React.createElement(SearchOutlined, null), testId: getTestId({ testId, appendText: "search" }), "aria-controls": "icon-picker-grid", "aria-activedescendant": isKeyboardNavigatingIcons && virtualFocusIndex >= 0
                    ? getIconId(virtualFocusIndex)
                    : undefined })),
        _.isEmpty(filteredCustomIcons) && _.isEmpty(filteredIconList) ? (React.createElement("div", { className: "px-4 mb-2.5 text-secondary h-[244px] flex flex-col justify-center items-center gap-4" },
            React.createElement("img", { src: NoSearchResultsIllustration, alt: "No Results", height: 90, width: 120 }),
            React.createElement("div", { className: "text-center" },
                React.createElement("div", { className: "text-label text-primary" }, "No results found"),
                React.createElement("div", { className: "text-body text-secondary" }, "Try using different keywords")))) : (React.createElement("div", { ref: gridRef, id: "icon-picker-grid", tabIndex: -1, className: "min-h-0 max-h-[206px] pb-3 overflow-y-auto" },
            areCustomIconsLoading ? (React.createElement("div", { className: "px-4 pt-0.5 pb-3", "data-section": "custom" },
                React.createElement("div", { className: "text-label text-secondary mb-1.5" }, "Custom"),
                customIconsLoader)) : (filteredCustomIcons.length > 0 && (React.createElement("div", { className: "px-3 pt-0.5 pb-3", "data-section": "custom", "aria-label": "Custom Icons" },
                React.createElement("div", { className: "text-label text-secondary mb-1 px-1", "aria-hidden": "true" }, "Custom"),
                React.createElement("div", { className: gridClasses, role: "listbox" }, filteredCustomIcons.map((icon, index) => {
                    // Render skeleton for loading icons
                    if (icon.isLoading || !icon.icon) {
                        return (React.createElement("div", { key: icon.name, className: "flex p-1", "aria-hidden": "true" },
                            React.createElement(SkeletonLoader, { width: 20, height: 20, className: "rounded-0.5" })));
                    }
                    // Get navigation index from the pre-calculated map
                    const navigationIndex = customIconNavigationIndices[index];
                    // If there's an acronym, no icon should appear selected
                    const hasAcronym = currentAcronymValue && currentAcronymValue.length > 0;
                    const isSelected = !hasAcronym && (selectedIcon === null || selectedIcon === void 0 ? void 0 : selectedIcon.name) === icon.name;
                    const hasVirtualFocus = isSearchFocused &&
                        isKeyboardNavigatingIcons &&
                        virtualFocusIndex === navigationIndex;
                    const iconContainerClass = cx("flex justify-center p-0.5 items-center rounded-1 border-2 hover:bg-surface-primary-active cursor-pointer", isSelected && "bg-surface-primary-active", hasVirtualFocus
                        ? "border-[#005fcc]"
                        : "border-transparent");
                    return (React.createElement(Tooltip, { dsVersion: "2.0", key: icon.name, tooltip: icon.name, destroyTooltipOnHide: true, visible: hasVirtualFocus || undefined },
                        React.createElement(DivElement, { id: getIconId(navigationIndex), role: "option", "aria-label": icon.name, "aria-selected": isSelected, className: iconContainerClass, onClick: () => handleIconClick(icon, navigationIndex), "data-icon-index": navigationIndex, "data-test-id": getTestId({
                                testId,
                                appendText: `custom-icon-${icon.name}`,
                            }) }, renderCustomIcon(icon))));
                }))))),
            filteredIconList.length > 0 && (React.createElement("div", { className: "px-3", "aria-label": "Toddle Icons" },
                React.createElement("div", { className: "text-label text-secondary mb-1 px-1", "aria-hidden": "true" }, "Toddle Icons"),
                React.createElement("div", { className: gridClasses, role: "listbox" }, filteredIconList.map((icon, index) => {
                    // Calculate actual index in combinedFilteredList
                    const actualIndex = selectableCustomIconsCount + index;
                    // If there's an acronym, no icon should appear selected
                    const hasAcronym = currentAcronymValue && currentAcronymValue.length > 0;
                    const isSelected = !hasAcronym && (selectedIcon === null || selectedIcon === void 0 ? void 0 : selectedIcon.name) === icon.name;
                    const hasVirtualFocus = isSearchFocused &&
                        isKeyboardNavigatingIcons &&
                        virtualFocusIndex === actualIndex;
                    const iconContainerClass = cx("flex justify-center p-0.5 items-center rounded-1 border-2 hover:bg-surface-primary-active cursor-pointer", isSelected && "bg-surface-primary-active", hasVirtualFocus ? "border-[#005fcc]" : "border-transparent");
                    return (React.createElement(Tooltip, { dsVersion: "2.0", key: icon.name, tooltip: icon.name, destroyTooltipOnHide: true, visible: hasVirtualFocus || undefined },
                        React.createElement(DivElement, { id: getIconId(actualIndex), role: "option", "aria-label": icon.name, "aria-selected": isSelected, className: iconContainerClass, onClick: () => handleIconClick(icon, actualIndex), "data-icon-index": actualIndex, "data-test-id": getTestId({
                                testId,
                                appendText: `toddle-icon-${icon.name}`,
                            }) }, applyColorToIcon(icon.icon, currentSelectedColor))));
                })))))),
        allowCustomIconUpload && !_.isEmpty(combinedFilteredList) && (React.createElement("div", { className: "border-t-1 border-secondary py-1.5 pl-1 pr-2" },
            React.createElement(Button, { dsVersion: "2.0", variant: "neutral", type: "plain", onClick: (e) => {
                    e.stopPropagation();
                    if (hasOpenModalRef)
                        hasOpenModalRef.current = true;
                    setIsUploadModalOpen(true);
                }, testId: getTestId({ testId, appendText: "custom-upload" }), icon: React.createElement(UploadOutlined, null) }, "Upload Icon"))),
        allowCustomIconUpload && isUploadModalOpen && (React.createElement(UploadIconModal, { icons: [...defaultIcons, ...customIcons], onClose: handleUploadModalClose, onSave: handleCustomIconSave, testId: getTestId({ testId, appendText: "upload-modal" }) }))));
};
//# sourceMappingURL=IconPickerMenu.js.map
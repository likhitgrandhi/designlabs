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
import React, { isValidElement, useEffect, useRef, useState } from "react";
import { Menu } from "antd";
import { TickLargeOutlined } from "@toddle-edu/ds-icons";
import cx from "classnames";
import { useMenuContext } from "../context/MenuContext";
import { RadioButton } from "../../../deprecated/RadioButton";
import { ConditionalWrapper, getTestId, noop, } from "../../../Utils/commonHelpers";
import { useTextWrappingDetection } from "../../../hooks/useTextWrappingDetection";
import { useKeyboardShortcutsContext } from "../../../Utils/KeyboardShortcutsContext";
import { Tooltip } from "../../../deprecated/Tooltip";
import { DropdownItemTextClassesMap, DropdownMenuToPrefixSizeMap, DropdownSubTextSizeMap, } from "../commonStyles";
import { Badge } from "../../../deprecated/Badge";
import _ from "lodash";
import { getTextWithMatchingText } from "../../SideNavigation/commonHelpers";
const { Item } = Menu;
export function DropdownMenuItem(props) {
    var _a;
    const { children, disabled = false, isDestructive = false, icon, customTestId, dropdownName = "dropdownMenu", onClick = noop, disabledTooltip, hasMultilineOptions = false, isMatchingTextEnabled = false, itemTitleContainerStyle = {}, searchText = "", style = {}, subText = "", isArchived, nextOption, tooltipPlacement = "bottomLeft", size = "medium", suffix, shortcut, testId, iconSize, labelSuffix, getTooltipContainer } = props, rest = __rest(props, ["children", "disabled", "isDestructive", "icon", "customTestId", "dropdownName", "onClick", "disabledTooltip", "hasMultilineOptions", "isMatchingTextEnabled", "itemTitleContainerStyle", "searchText", "style", "subText", "isArchived", "nextOption", "tooltipPlacement", "size", "suffix", "shortcut", "testId", "iconSize", "labelSuffix", "getTooltipContainer"]);
    const menuContextConsumer = useMenuContext();
    const { selectedItem, selectionType = "tick", showSelection = false, } = menuContextConsumer;
    const { eventKey } = rest;
    const { areShortcutsEnabled } = useKeyboardShortcutsContext();
    const areShortcutsEnabledLocal = areShortcutsEnabled && shortcut;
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
    const itemClasses = cx(prefixIcon ? "flex" : "block", "!pl-4 !pr-4 group/option w-full", {
        "text-placeholder bg-surface-primary-enabled dropdown-v2-disabled": disabled,
        "text-semantic-error hover:bg-surface-semantic-error": isDestructive && !disabled,
        "hover:bg-surface-primary-hover": !isDestructive && !disabled,
        "border-b-1": isArchived && (nextOption === null || !(nextOption === null || nextOption === void 0 ? void 0 : nextOption.isArchived)),
    }, isArchived ? "archived border-secondary border-t-1" : "", isArchived && !disabled ? "hover:archived-hover" : "", !!subText && "items-start", DropdownItemTextClassesMap[size], size);
    // add max-width here for truncate function to work
    const contentClasses = cx({
        "text-placeholder": disabled,
        "text-semantic-error group-hover/option:text-semantic-error": !disabled && isDestructive,
        "group-hover/option:text-primary text-primary": !disabled && !isDestructive,
    });
    const titleClasses = cx({
        "whitespace-normal": hasMultilineOptions,
        truncate: !hasMultilineOptions,
    });
    const subTextClasses = cx("block", {
        "whitespace-normal": hasMultilineOptions,
        truncate: !hasMultilineOptions,
    }, !isDestructive && !disabled && "text-secondary", isDestructive && !disabled && "text-semantic-error", DropdownSubTextSizeMap[size]);
    const iconClasses = cx("shrink-0", prefixDisplayName !== "Avatar"
        ? isDestructive && !disabled
            ? "icon-semantic-error"
            : disabled
                ? "!icon-disabled"
                : "group-hover/option:icon-hover icon-secondary"
        : "");
    const titleRef = useRef(null);
    const subTitleRef = useRef(null);
    const isTitleTextWrapping = useTextWrappingDetection(titleRef, hasMultilineOptions, [children, hasMultilineOptions]);
    // if suffix is present or shortcut exists or tick selection is enabled
    const hasSuffixElement = (showSelection && selectionType === "tick") ||
        suffix ||
        areShortcutsEnabledLocal;
    // Determine alignment based on subtext presence and text wrapping
    const hasSubText = !!subText && subText.length > 0;
    const shouldAlignToStart = hasSubText || (hasMultilineOptions && isTitleTextWrapping);
    const menuItemClasses = cx("flex", {
        "items-start": shouldAlignToStart,
        "items-center": !shouldAlignToStart,
    }, {
        "justify-between": hasSuffixElement,
    });
    const menuItemContainerClasses = cx("flex w-full min-w-0", {
        "items-start": shouldAlignToStart,
        "items-center": !shouldAlignToStart,
    });
    const conditionalWrapperClasses = cx("flex gap-1", {
        "items-start": shouldAlignToStart,
        "items-center": !shouldAlignToStart,
    });
    const [showTooltipOnTitle, setShowTooltipOnTitle] = useState(false);
    const [showTooltipOnSubtitle, setShowTooltipOnSubtitle] = useState(false);
    useEffect(() => {
        if (titleRef && titleRef.current) {
            const titleElement = titleRef === null || titleRef === void 0 ? void 0 : titleRef.current;
            if (titleElement.scrollWidth > (titleElement === null || titleElement === void 0 ? void 0 : titleElement.offsetWidth)) {
                setShowTooltipOnTitle(true);
            }
        }
    }, [children]);
    useEffect(() => {
        if (subTitleRef && subTitleRef.current) {
            const subTitleElement = subTitleRef === null || subTitleRef === void 0 ? void 0 : subTitleRef.current;
            if (subTitleElement.scrollWidth > (subTitleElement === null || subTitleElement === void 0 ? void 0 : subTitleElement.offsetWidth)) {
                setShowTooltipOnSubtitle(true);
            }
        }
    }, [subText]);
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
        // Non-avatar icons in medium dropdowns with subtext should have a wrapper
        if (computedIconSize === "large" && isMediumDropdown) {
            return (React.createElement("div", { className: "p-2 mr-2 max-h-9 rounded-2 bg-surface-secondary-enabled" }, iconElement));
        }
        // Default rendering for all other icons
        return iconElement;
    };
    const renderRadioButton = (position) => {
        if (!showSelection || selectionType !== "radio")
            return null;
        const hasValidPrefix = isValidElement(prefixIcon);
        const shouldRenderRadioButton = (position === "left" && !hasValidPrefix) ||
            (position === "right" && hasValidPrefix);
        const radioButtonClasses = cx(position === "left" ? "pr-2" : "pl-2");
        if (shouldRenderRadioButton) {
            return (React.createElement("span", { className: radioButtonClasses },
                React.createElement(RadioButton, { checked: (selectedItem === null || selectedItem === void 0 ? void 0 : selectedItem.key) === eventKey, disabled: disabled, onChange: () => { }, "aria-labelledby": eventKey, "aria-hidden": true, 
                    // NOTE: ideally it should be of type RadioButtonSizes
                    size: size, dsVersion: "2.0" })));
        }
    };
    const showTickSelection = showSelection && selectionType === "tick";
    const isValidLabelSuffix = isValidElement(labelSuffix);
    const menuItem = (React.createElement("span", { className: menuItemClasses },
        React.createElement("div", { className: menuItemContainerClasses },
            renderRadioButton("left"),
            renderPrefix(),
            React.createElement("span", { style: itemTitleContainerStyle, className: cx("flex flex-col grow w-full max-w-[320px] truncate", disabled ? "opacity-40" : "opacity-100", contentClasses), id: eventKey },
                children && (React.createElement(ConditionalWrapper, { condition: isValidLabelSuffix, wrapper: (children) => (React.createElement("span", { className: conditionalWrapperClasses }, children)) },
                    React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, tooltip: children, placement: tooltipPlacement, visible: !disabled && showTooltipOnTitle, destroyTooltipOnScroll: !_.isFunction(getTooltipContainer), getTooltipContainer: getTooltipContainer, dsVersion: "2.0" },
                        React.createElement("span", { dir: "auto", className: titleClasses, ref: titleRef }, getTextWithMatchingText(isMatchingTextEnabled, children, searchText))),
                    isValidLabelSuffix && labelSuffix)),
                subText && (React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, tooltip: subText, placement: tooltipPlacement, visible: !disabled && showTooltipOnSubtitle, destroyTooltipOnScroll: !_.isFunction(getTooltipContainer), getTooltipContainer: getTooltipContainer, dsVersion: "2.0" },
                    React.createElement("span", { dir: "auto", className: subTextClasses, ref: subTitleRef }, getTextWithMatchingText(isMatchingTextEnabled, subText, searchText, "small")))))),
        renderRadioButton("right"),
        (showTickSelection || suffix) && !areShortcutsEnabledLocal && (React.createElement("span", { className: "flex items-center ml-3 shrink-0 min-h-5 min-w-5", style: { opacity: disabled ? "0.4" : "1" } }, (selectedItem === null || selectedItem === void 0 ? void 0 : selectedItem.key) === eventKey && showTickSelection ? (React.createElement(TickLargeOutlined, { className: iconClasses, size: DropdownMenuToPrefixSizeMap[size] })) : (suffix))),
        areShortcutsEnabledLocal && (React.createElement("div", { className: cx("flex ml-3", { "opacity-40": disabled }) },
            React.createElement(Badge, { value: shortcut === null || shortcut === void 0 ? void 0 : shortcut.label, type: "shortcut", dsVersion: "2.0", shape: "square" })))));
    const getAriaProps = () => {
        const isSelected = (selectedItem === null || selectedItem === void 0 ? void 0 : selectedItem.key) === eventKey;
        const isRadioType = selectionType === "radio";
        const role = isRadioType ? "menuitemradio" : "menuitem";
        const ariaProps = {
            role,
        };
        if (isRadioType) {
            ariaProps["aria-checked"] = isSelected;
        }
        if (isSelected) {
            ariaProps["aria-current"] = "page";
        }
        return ariaProps;
    };
    return (React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, visible: disabled && disabledTooltip ? true : false, destroyTooltipOnScroll: !_.isFunction(getTooltipContainer), getTooltipContainer: getTooltipContainer, tooltip: disabledTooltip, placement: tooltipPlacement, align: {
            offset: ["left", "right", "top", "bottom"].includes(tooltipPlacement)
                ? []
                : [16, 0],
        }, dsVersion: "2.0" },
        React.createElement(Item, Object.assign({}, rest, getAriaProps(), { className: itemClasses, disabled: disabled, "data-test-id": customTestId !== null && customTestId !== void 0 ? customTestId : getTestId({ testId, appendText: eventKey }), "data-focus-id": eventKey, style: hasMultilineOptions ? Object.assign(Object.assign({}, style), itemTitleContainerStyle) : style }), menuItem)));
}
//# sourceMappingURL=DropdownMenuItem.js.map
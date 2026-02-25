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
import cx from "classnames";
import { Tooltip } from "../../../deprecated/Tooltip";
import { DropdownItemTextClassesMap, DropdownMenuToPrefixSizeMap, DropdownSubTextSizeMap, } from "../commonStyles";
import { ConditionalWrapper } from "../../../Utils/commonHelpers";
import { useTextWrappingDetection } from "../../../hooks/useTextWrappingDetection";
import _ from "lodash";
const { SubMenu } = Menu;
export function DropdownSubMenu(_a) {
    var _b;
    var { children, disabled = false, title, icon, subText = "", hasMultilineOptions, itemTitleContainerStyle, disabledTooltip, tooltipPlacement = "bottomLeft", size = "medium", iconSize, labelSuffix, getTooltipContainer } = _a, rest = __rest(_a, ["children", "disabled", "title", "icon", "subText", "hasMultilineOptions", "itemTitleContainerStyle", "disabledTooltip", "tooltipPlacement", "size", "iconSize", "labelSuffix", "getTooltipContainer"]);
    const titleRef = useRef(null);
    const subTitleRef = useRef(null);
    const [showTooltipOnTitle, setShowTooltipOnTitle] = useState(false);
    const [showTooltipOnSubtitle, setShowTooltipOnSubtitle] = useState(false);
    const isTitleTextWrapping = useTextWrappingDetection(titleRef, hasMultilineOptions, [title, hasMultilineOptions]);
    // Determine the icon size based on the provided iconSize prop or subText length
    const computedIconSize = iconSize !== null && iconSize !== void 0 ? iconSize : (subText && subText.length > 0 ? "large" : "small");
    useEffect(() => {
        if (titleRef && titleRef.current) {
            const titleElement = titleRef === null || titleRef === void 0 ? void 0 : titleRef.current;
            if (titleElement.scrollWidth > (titleElement === null || titleElement === void 0 ? void 0 : titleElement.offsetWidth)) {
                setShowTooltipOnTitle(true);
            }
        }
    }, [title]);
    useEffect(() => {
        if (subTitleRef && subTitleRef.current) {
            const subTitleElement = subTitleRef === null || subTitleRef === void 0 ? void 0 : subTitleRef.current;
            if (subTitleElement.scrollWidth > (subTitleElement === null || subTitleElement === void 0 ? void 0 : subTitleElement.offsetWidth)) {
                setShowTooltipOnSubtitle(true);
            }
        }
    }, [subText]);
    // Can't we directly Typecast the `icon` prop in the interface?
    //
    // Typecasting `icon` prop in the interface to `React.ReactElement<SystemIconProps | AvatarPropsV2>` will force
    // other components consuming Dropdown like BulkActionToolbar, Tabs, etc to pass only that specific type,
    // which they currently don't, they are accepting generic React.ReactElement.
    // Instead, we keep the prop flexible (`React.ReactElement`) and safely typecast it here.
    const prefixIcon = icon;
    const prefixDisplayName = (_b = prefixIcon === null || prefixIcon === void 0 ? void 0 : prefixIcon.type) === null || _b === void 0 ? void 0 : _b.displayName;
    // Determine alignment based on subtext presence and text wrapping
    const hasSubText = !!subText && subText.length > 0;
    const shouldAlignToStart = hasSubText || (hasMultilineOptions && isTitleTextWrapping);
    const subMenuClasses = cx("group/option dropdown-submenu dropdown-submenu-v2", {
        "dropdown-v2-disabled": disabled,
        "text-primary hover:bg-surface-primary-hover": !disabled,
        "submenu-should-align-start": shouldAlignToStart,
    });
    const subMenuContainerClasses = cx("flex w-full", {
        "items-start": shouldAlignToStart,
        "items-center": !shouldAlignToStart,
    });
    const subMenuContentClasses = cx("flex flex-col max-w-[320px] w-full min-w-0", disabled ? "text-placeholder opacity-40" : "text-primary");
    const iconClasses = cx("shrink-0 ant-dropdown-menu-item-wrapped-icon", disabled
        ? "!icon-disabled opacity-40"
        : "group-hover/option:icon-hover icon-secondary opacity-100");
    const subMenuTitleClasses = cx(DropdownItemTextClassesMap[size], {
        truncate: !hasMultilineOptions,
    });
    const subTextClasses = cx("text-secondary", {
        truncate: !hasMultilineOptions,
        "whitespace-normal": hasMultilineOptions,
    }, DropdownSubTextSizeMap[size]);
    const conditionalWrapperClasses = cx("flex gap-1", {
        "items-start": shouldAlignToStart,
        "items-center": !shouldAlignToStart,
    });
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
        // For medium dropdown, if the prefix is not an avatar and icon size is large
        const shouldWrapIcon = !isAvatarPrefix && isMediumDropdown && computedIconSize === "large";
        if (shouldWrapIcon) {
            return (React.createElement("div", { className: "flex p-2 mr-2 rounded-2 bg-surface-secondary-enabled min-w-fit" }, iconElement));
        }
        return iconElement;
    };
    const isValidLabelSuffix = isValidElement(labelSuffix);
    const subMenuOption = (React.createElement("span", { className: subMenuContainerClasses },
        renderPrefix(),
        React.createElement("div", { className: subMenuContentClasses },
            React.createElement(ConditionalWrapper, { condition: isValidLabelSuffix, wrapper: (children) => (React.createElement("span", { className: conditionalWrapperClasses }, children)) },
                React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, tooltip: title, placement: tooltipPlacement, visible: !disabled && showTooltipOnTitle, destroyTooltipOnScroll: !_.isFunction(getTooltipContainer), getTooltipContainer: getTooltipContainer },
                    React.createElement("span", { dir: "auto", className: subMenuTitleClasses, ref: titleRef }, title)),
                isValidLabelSuffix && labelSuffix),
            subText && (React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, tooltip: subText, placement: tooltipPlacement, visible: !disabled && showTooltipOnSubtitle, destroyTooltipOnScroll: !_.isFunction(getTooltipContainer), getTooltipContainer: getTooltipContainer },
                React.createElement("span", { dir: "auto", className: subTextClasses, ref: subTitleRef }, subText))))));
    return (React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, tooltip: disabledTooltip, placement: tooltipPlacement, visible: disabled, align: {
            offset: ["left", "right", "top", "bottom"].includes(tooltipPlacement)
                ? []
                : [16, 0],
        } },
        React.createElement(SubMenu, Object.assign({}, rest, { title: subMenuOption, disabled: disabled, className: subMenuClasses, style: itemTitleContainerStyle, popupOffset: [0, -13] }), children)));
}
//# sourceMappingURL=DropdownSubMenu.js.map
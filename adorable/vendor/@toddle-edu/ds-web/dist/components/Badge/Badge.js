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
import React from "react";
import cx from "classnames";
import { noop } from "../../Utils/commonHelpers";
import { getShortcutCode } from "../../Utils/shortcutHelpers";
const BadgePositionClassMap = {
    left: "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2",
    topRight: "top-0 right-0 translate-x-1/2 -translate-y-1/2",
    topLeft: "top-0 left-0 -translate-x-1/2 -translate-y-1/2",
    bottomRight: "bottom-0 right-0 translate-x-1/2 translate-y-1/2",
    bottomLeft: " bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
};
const DotColorMap = {
    critical: "bg-[var(--icon-semantic-error)]",
    informative: "bg-[var(--icon-semantic-info)]",
    success: "bg-[var(--icon-semantic-success)]",
    warning: "bg-[var(--icon-semantic-warning)]",
};
const DotSizeMap = {
    "xxx-small": "h-1.5 w-1.5",
    "xx-small": "h-2 w-2",
    "x-small": "h-3 w-3",
};
const colorBoxShadowMap = {
    informative: "rgba(0, 124, 140, 0.1)",
    success: "rgba(0, 135, 104, 0.1)",
    warning: "rgba(166, 91, 0, 0.1)",
    critical: "rgba(214, 58, 63, 0.1)",
};
const getDotBadgeBoxShadow = (color, size) => {
    const spreadRadius = size === "x-small" ? "3px" : "2px";
    return `0px 0px 0px ${spreadRadius} ${colorBoxShadowMap[color]}`;
};
const getBadgeOffsets = (props) => {
    const { placement = "topRight", offset } = props;
    if (!offset) {
        return {};
    }
    const xOffset = placement.toLowerCase().includes("left")
        ? { left: offset[0] }
        : { right: offset[0] };
    const yOffset = placement.toLowerCase().includes("top")
        ? { top: offset[1] }
        : { bottom: offset[1] };
    return Object.assign(Object.assign({}, xOffset), yOffset);
};
const containerClickHandler = (children, ...args) => {
    const childrenProps = children === null || children === void 0 ? void 0 : children.props;
    if (childrenProps) {
        const { disabled, onClick } = childrenProps;
        if (!disabled && !!onClick)
            return onClick(...args);
    }
};
const IconBadge = (props) => {
    const { placement = "topRight", children, icon, variant = "critical", containerStyle = {}, "aria-hidden": ariaHidden, } = props;
    const variantClassMap = {
        critical: "bg-[var(--icon-semantic-error)]",
        dark: "bg-[var(--icon-primary)]",
        informative: "bg-[var(--icon-semantic-info)]",
        success: "bg-[var(--icon-semantic-success)]",
        warning: "bg-[var(--icon-semantic-warning)]",
    };
    const iconBadgeContainerClass = cx("w-5 h-5 rounded-full flex justify-center items-center", variantClassMap[variant]);
    if (!children)
        return (React.createElement("div", { "data-ds-version": "2.0", "aria-hidden": ariaHidden, className: iconBadgeContainerClass }, icon &&
            React.cloneElement(icon, {
                variant: "on",
                size: "xxxx-small",
            })));
    return (React.createElement("div", { className: "relative inline-flex", style: containerStyle, "data-ds-version": "2.0", role: "none", onClick: (...args) => containerClickHandler(children, ...args) },
        React.cloneElement(children, {
            onClick: noop,
        }),
        React.createElement("div", { className: cx("absolute", iconBadgeContainerClass, BadgePositionClassMap[placement]), "aria-hidden": ariaHidden, style: getBadgeOffsets(props) }, icon &&
            React.cloneElement(icon, {
                variant: "on",
                size: "xxxx-small",
            }))));
};
const DotBadge = (props) => {
    const { size = "xx-small", variant = "default", color = "critical", placement = "topRight", children, containerStyle = {}, "aria-hidden": ariaHidden, shouldAnimateActiveDotBadge = false, } = props;
    const dotStyle = Object.assign({ boxShadow: variant === "active" && !shouldAnimateActiveDotBadge
            ? getDotBadgeBoxShadow(color, size)
            : "none" }, getBadgeOffsets(props));
    const dotBadgeContainerClass = cx("rounded-full", DotColorMap[color], DotSizeMap[size], {
        [`animated-active-dot-badge-${color}`]: variant === "active" && shouldAnimateActiveDotBadge,
    });
    if (!children)
        return (React.createElement("div", { "data-ds-version": "2.0", "aria-hidden": ariaHidden, className: dotBadgeContainerClass, style: dotStyle }));
    return (React.createElement("div", { className: "relative inline-flex", role: "none", style: containerStyle, onClick: (...args) => containerClickHandler(children, ...args) },
        React.cloneElement(children, {
            onClick: noop,
        }),
        React.createElement("div", { "data-ds-version": "2.0", "aria-hidden": ariaHidden, className: cx("absolute", dotBadgeContainerClass, BadgePositionClassMap[placement]), style: dotStyle })));
};
const NumericBadge = (props) => {
    const { size = "xx-small", variant = "notifications", value = 0, placement = "topRight", children, disabled = false, showZero = false, containerStyle = {}, shape = "circle", "aria-hidden": ariaHidden, } = props;
    const finalValue = value > 99 ? "99+" : value;
    if (value < 1 && !showZero && children) {
        return (React.createElement(React.Fragment, null, React.cloneElement(children, Object.assign(Object.assign({ "aria-hidden": ariaHidden }, props.iconProps), { disabled, "data-ds-version": "2.0" }))));
    }
    if (!showZero && value < 1) {
        return null;
    }
    const variantClassMap = {
        notifications: "bg-interactive-primary text-reverse",
        dark: "bg-interactive-neutral text-reverse",
        subtle: "bg-surface-tertiary-enabled text-primary",
        disabled: "bg-surface-primary-disabled text-disabled cursor-not-allowed",
    };
    const numericBadgeSizeMap = {
        "x-small": "h-6 w-fit px-2",
        "xx-small": "min-h-5 h-5 px-1.5 min-w-5",
        "xxx-small": "min-h-4 h-4 px-1 min-w-4",
    };
    const numericBadgeContainerClass = cx("text-center inline-flex items-center justify-center", size === "xxx-small" ? "text-label-xs" : "text-label-s", numericBadgeSizeMap[size], !disabled ? variantClassMap[variant] : variantClassMap["disabled"], shape === "circle" ? "rounded-full" : "rounded-1");
    const numericBadgeStyle = Object.assign({}, getBadgeOffsets(props));
    if (!children)
        return (React.createElement("span", { "aria-hidden": ariaHidden, "data-ds-version": "2.0", className: numericBadgeContainerClass, style: numericBadgeStyle }, finalValue));
    return (React.createElement("div", { className: "relative inline-flex", role: "none", style: containerStyle, onClick: (...args) => containerClickHandler(children, ...args) },
        React.cloneElement(children, Object.assign(Object.assign({}, props.iconProps), { onClick: noop })),
        React.createElement("span", { "data-ds-version": "2.0", "aria-hidden": ariaHidden, className: cx("absolute", numericBadgeContainerClass, BadgePositionClassMap[placement]), style: numericBadgeStyle }, finalValue)));
};
const ShortcutBadge = (props) => {
    const { size = "xx-small", value, placement = "topRight", children, disabled = false, containerStyle = {}, shortcut, shape = "circle", "aria-hidden": ariaHidden, } = props;
    if (!value && !(shortcut === null || shortcut === void 0 ? void 0 : shortcut.code))
        return null;
    const shortcutBadgeSizeMap = {
        "x-small": "h-6 min-w-6",
        "xx-small": "h-5 min-w-5",
        "xxx-small": "h-4 min-w-4",
    };
    const shortcutBadgePaddingMap = {
        "x-small": "1px 7px 0",
        "xx-small": "1px 5px 0",
        "xxx-small": "1px 3px 0px",
    };
    const shortcutBadgeContainerClass = cx("flex items-center justify-center text-center inline-block whitespace-nowrap border-1 bg-surface-primary-overlay", shortcutBadgeSizeMap[size], shape === "circle" ? "rounded-full" : "rounded-1", disabled
        ? "text-disabled border-disabled cursor-not-allowed"
        : "text-primary border-overlay", size === "xxx-small" ? "text-body-xs" : "text-body-s");
    const shortcutBadgeStyle = Object.assign(Object.assign({}, getBadgeOffsets(props)), { padding: shortcutBadgePaddingMap[size] });
    if (!children)
        return (React.createElement("span", { "data-ds-version": "2.0", "aria-hidden": ariaHidden, className: shortcutBadgeContainerClass, style: shortcutBadgeStyle }, (shortcut === null || shortcut === void 0 ? void 0 : shortcut.code) ? getShortcutCode(shortcut) : value));
    return (React.createElement("div", { className: "relative inline-flex", role: "none", style: containerStyle, onClick: (...args) => containerClickHandler(children, ...args) },
        React.cloneElement(children, {
            onClick: noop,
        }),
        React.createElement("span", { "data-ds-version": "2.0", "aria-hidden": ariaHidden, className: cx("absolute", shortcutBadgeContainerClass, BadgePositionClassMap[placement]), style: shortcutBadgeStyle }, value)));
};
export const BadgeV2 = (props) => {
    const { type = "numeric", variant, "aria-hidden": ariaHidden = true } = props, rest = __rest(props, ["type", "variant", "aria-hidden"]);
    switch (type) {
        case "dot":
            return (React.createElement(DotBadge, Object.assign({}, rest, { "aria-hidden": ariaHidden, type: type, variant: variant })));
        case "icon":
            return (React.createElement(IconBadge, Object.assign({}, rest, { "aria-hidden": ariaHidden, type: type, variant: variant })));
        case "shortcut":
            return (React.createElement(ShortcutBadge, Object.assign({ "aria-hidden": ariaHidden, type: type }, rest)));
        default:
            return (React.createElement(NumericBadge, Object.assign({}, rest, { "aria-hidden": ariaHidden, type: type, variant: variant })));
    }
};
//# sourceMappingURL=Badge.js.map
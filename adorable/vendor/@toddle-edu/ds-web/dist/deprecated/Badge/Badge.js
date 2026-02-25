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
import { noop, splitLegacyProps } from "../../Utils/commonHelpers";
import _ from "lodash";
import { useDSContext } from "../../Utils/DSContext";
import { BadgeV2 } from "../../components/Badge";
const BadgePositionClassMap = {
    left: "absolute top-1/2 left-0 transform -translate-x-1/2 -translate-y-1/2",
    topRight: "absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2",
    topLeft: "absolute top-0 left-0 transform -translate-x-1/2 -translate-y-1/2",
    bottomRight: "absolute bottom-0 right-0 transform translate-x-1/2 translate-y-1/2",
    bottomLeft: " absolute bottom-0 left-0 transform -translate-x-1/2 translate-y-1/2",
};
const DotColorMap = {
    critical: "bg-iconCritical",
    informative: "bg-iconLink",
    success: "bg-iconSuccess",
    warning: "bg-yellow300",
};
const DotSizeMap = {
    medium: "h-1.5 w-1.5",
    large: "h-2 w-2",
    "x-large": "h-2.5 w-2.5",
};
const colorBoxShadowMap = {
    informative: "rgba(0, 131, 146, 0.1)",
    success: "rgba(35, 133, 109, 0.1)",
    warning: "rgba(194, 130, 0, 0.1)",
    critical: "rgba(211, 56, 82, 0.2)",
};
const getDotBadgeBoxShadow = (color, size) => {
    const spreadRadius = size === "x-small" ? "3px" : "2px";
    return `0px 0px 0px ${spreadRadius} ${colorBoxShadowMap[color]}`;
};
const getBadgeOffsets = (props) => {
    const { placement = "topRight", offset } = props;
    const xOffset = _.includes(placement.toLowerCase(), "left")
        ? { left: offset === null || offset === void 0 ? void 0 : offset[0] }
        : { right: offset === null || offset === void 0 ? void 0 : offset[0] };
    const yOffset = _.includes(placement.toLowerCase(), "top")
        ? { top: offset === null || offset === void 0 ? void 0 : offset[1] }
        : { bottom: offset === null || offset === void 0 ? void 0 : offset[1] };
    return Object.assign(Object.assign({}, xOffset), yOffset);
};
const IconBadge = (props) => {
    var _a, _b, _c;
    const { placement = "topRight", children, icon, variant = "critical", containerStyle = {}, "aria-hidden": ariaHidden, } = props;
    const variantClassMap = {
        critical: "bg-iconCritical",
        dark: "bg-surfaceDark",
        informative: "bg-iconLink",
        success: "bg-iconSuccess",
        warning: "bg-iconWarning",
    };
    const iconBadgeContainerClass = cx("w-5 h-5 rounded-full flex justify-center items-center", variantClassMap[variant]);
    const onContainerClick = ((_a = children === null || children === void 0 ? void 0 : children.props) === null || _a === void 0 ? void 0 : _a.disabled)
        ? noop
        : (_c = (_b = children === null || children === void 0 ? void 0 : children.props) === null || _b === void 0 ? void 0 : _b.onClick) !== null && _c !== void 0 ? _c : noop;
    return children ? (React.createElement("div", { className: "relative inline-flex", style: containerStyle, onClick: onContainerClick, role: "none" },
        React.cloneElement(children, {
            onClick: noop,
        }),
        React.createElement("div", { "data-ds-version": "1.0", className: cx(iconBadgeContainerClass, BadgePositionClassMap[placement]), "aria-hidden": ariaHidden, style: getBadgeOffsets(props) }, icon &&
            React.cloneElement(icon, {
                variant: "on",
                size: "xxxx-small",
            })))) : (React.createElement("div", { "data-ds-version": "1.0", "aria-hidden": ariaHidden, className: iconBadgeContainerClass }, icon &&
        React.cloneElement(icon, {
            variant: "on",
            size: "xxxx-small",
        })));
};
const DotBadge = (props) => {
    var _a, _b, _c;
    const { size = "medium", variant = "default", color = "critical", placement = "topRight", children, containerStyle = {}, shouldAnimateActiveDotBadge = false, "aria-hidden": ariaHidden, } = props;
    const dotStyle = Object.assign({ boxShadow: variant === "active" && !shouldAnimateActiveDotBadge
            ? getDotBadgeBoxShadow(color, size)
            : "none" }, getBadgeOffsets(props));
    const dotBadgeContainerClass = cx("rounded-full", DotColorMap[color], DotSizeMap[size], {
        [`animated-active-dot-badge-${color}`]: variant === "active" && shouldAnimateActiveDotBadge,
    });
    const onContainerClick = ((_a = children === null || children === void 0 ? void 0 : children.props) === null || _a === void 0 ? void 0 : _a.disabled)
        ? noop
        : (_c = (_b = children === null || children === void 0 ? void 0 : children.props) === null || _b === void 0 ? void 0 : _b.onClick) !== null && _c !== void 0 ? _c : noop;
    return children ? (React.createElement("div", { className: "relative inline-flex", style: containerStyle, onClick: onContainerClick, role: "none" },
        React.cloneElement(children, {
            onClick: noop,
        }),
        React.createElement("div", { "data-ds-version": "1.0", "aria-hidden": ariaHidden, className: cx(dotBadgeContainerClass, BadgePositionClassMap[placement]), style: dotStyle }))) : (React.createElement("div", { "data-ds-version": "1.0", "aria-hidden": ariaHidden, className: dotBadgeContainerClass, style: dotStyle }));
};
const NumericBadge = (props) => {
    var _a, _b, _c;
    const { size = "medium", variant = "notifications", value = 0, placement = "topRight", children, disabled = false, showZero = false, containerStyle = {}, "aria-hidden": ariaHidden, } = props;
    const finalValue = value > 99 ? "99+" : value;
    if (value < 1 && !showZero && children) {
        return (React.createElement(React.Fragment, null, React.cloneElement(children, Object.assign(Object.assign({ "aria-hidden": ariaHidden }, props.iconProps), { disabled, "data-ds-version": "1.0" }))));
    }
    if (!showZero && value < 1) {
        return React.createElement(React.Fragment, null);
    }
    const variantClassMap = {
        notifications: "bg-interactiveOneDefault border-boderCritical text-textOn",
        inverted: "bg-iconDefault border-borderDark text-textOn",
        filter: "bg-interactiveFourDefault border-interactiveFourDefault text-textOn",
        subtle: "bg-surfaceDefault text-textSubtle",
        disabled: "bg-surfaceDisabled text-textDisabled cursor-not-allowed",
    };
    const numericBadgeContainerClass = cx("text-label-4 rounded-full text-center inline-block", size === "medium" ? "h-5 py-0.5 px-1" : "h-6 py-1 px-1.5", !disabled ? variantClassMap[variant] : variantClassMap["disabled"]);
    const numericBadgeStyle = Object.assign({ minWidth: size === "medium" ? 20 : 24 }, getBadgeOffsets(props));
    const onContainerClick = ((_a = children === null || children === void 0 ? void 0 : children.props) === null || _a === void 0 ? void 0 : _a.disabled)
        ? noop
        : (_c = (_b = children === null || children === void 0 ? void 0 : children.props) === null || _b === void 0 ? void 0 : _b.onClick) !== null && _c !== void 0 ? _c : noop;
    return children ? (React.createElement("div", { className: "relative inline-flex", style: containerStyle, onClick: onContainerClick, role: "none" },
        React.cloneElement(children, Object.assign(Object.assign({}, props.iconProps), { onClick: noop })),
        React.createElement("span", { "data-ds-version": "1.0", "aria-hidden": ariaHidden, className: cx(numericBadgeContainerClass, BadgePositionClassMap[placement]), style: numericBadgeStyle }, finalValue))) : (React.createElement("span", { "data-ds-version": "1.0", "aria-hidden": ariaHidden, className: numericBadgeContainerClass, style: numericBadgeStyle }, finalValue));
};
const Badge = (props) => {
    const { type = "numeric", variant, "aria-hidden": ariaHidden = true } = props, rest = __rest(props, ["type", "variant", "aria-hidden"]);
    switch (type) {
        case "numeric":
            return (React.createElement(NumericBadge
            /**
             * passing rest as NumericBadgeProps because BadgeProp
             * merged the size for dot and numeric variants thus
             * we are getting error for size prop
             */
            , Object.assign({}, rest, { "aria-hidden": ariaHidden, type: type, variant: variant })));
        case "dot":
            return (React.createElement(DotBadge, Object.assign({ "aria-hidden": ariaHidden }, rest, { type: type, variant: variant })));
        case "icon":
            return (React.createElement(IconBadge, Object.assign({ "aria-hidden": ariaHidden }, rest, { type: type, variant: variant })));
    }
};
const BadgeSelector = (props) => {
    var _a;
    const { dsVersion: contextDsVersion } = useDSContext();
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return React.createElement(BadgeV2, Object.assign({}, propsWithoutLegacy));
    }
    return React.createElement(Badge, Object.assign({}, propsWithoutLegacy, legacyProps));
};
export { BadgeSelector as Badge };
Badge.displayName = "Button";
//# sourceMappingURL=Badge.js.map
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
import { Avatar } from "./Avatar";
import { Tooltip } from "../Tooltip";
import { detectTouchDevice, noop, getNumberFromString, splitLegacyProps, } from "../../Utils/commonHelpers";
import { AvatarGroupV2 } from "../../components/Avatar";
import { useDSContext } from "../../Utils/DSContext";
const SizeBorderWidthMap = {
    "x-small": "border-1",
    small: "border-2",
    medium: "border-2",
    "x-large": "border-3",
};
const SizeMarginMap = {
    "x-small": "-ml-2.5",
    small: "-ml-3",
    medium: "-ml-4",
    "x-large": "-ml-5",
};
const SizeFontSizeStyleMapping = {
    "x-large": { fontSize: "16px" },
    medium: { fontSize: "14px" },
    small: { fontSize: "10px" },
    "x-small": { fontSize: "8px" },
};
const colors = ["violet", "blue", "yellow", "pink"];
const AvatarGroup = (props) => {
    const { children, iconType, max = 2, shape, size = "small", shade = "dark", showTooltip = true, onClick = noop, ["aria-label"]: ariaLabel, } = props;
    const isTouchDevice = detectTouchDevice();
    const avatarActionTrigger = isTouchDevice ? "click" : "hover";
    const avatarClass = cx("border-white border-solid", SizeBorderWidthMap[size]);
    const childrenArray = React.Children.toArray(children).map((child, index) => {
        const _child = child;
        const className = cx(avatarClass, {
            [SizeMarginMap[size]]: index !== 0,
        });
        const childColor = _child.props.color
            ? _child.props.color
            : colors[getNumberFromString(_child.props.id) % colors.length];
        return React.cloneElement(_child, {
            color: childColor,
            iconType,
            size,
            shade,
            shape,
            className,
        });
    });
    const avatarsLength = childrenArray.length;
    const childrenToShow = childrenArray.slice(0, max);
    const childrenToHide = childrenArray.slice(max, avatarsLength);
    const hasHiddenAvatars = childrenToHide.length > 0;
    const avatarTooltip = childrenArray
        .filter((child) => child.props.name && child.props.name.length > 0)
        .map((child) => child.props.name)
        .join("\n");
    const getAriaLabel = () => {
        if (ariaLabel)
            return ariaLabel;
        const avatarNames = childrenArray
            .map((child) => child.props.name)
            .filter((name) => name && name.length > 0);
        return avatarNames.length > 0
            ? avatarNames.join(", ")
            : `Avatar group of ${avatarsLength} people`;
    };
    return (React.createElement(Tooltip, { visible: showTooltip, trigger: [avatarActionTrigger], getTooltipContainer: (node) => {
            return node;
        }, destroyTooltipOnScroll: false, tooltip: React.createElement("div", { className: "whitespace-pre-wrap max-h-32 -mx-2.5 px-2.5 overflow-y-auto" }, avatarTooltip) },
        React.createElement("div", { "aria-label": getAriaLabel(), "data-ds-version": "1.0", onClick: onClick, className: "inline-flex" },
            childrenToShow,
            hasHiddenAvatars && (React.createElement(Avatar, { shade: shade, size: size, shape: shape, className: cx(avatarClass, SizeMarginMap[size]) },
                React.createElement("span", { style: SizeFontSizeStyleMapping[size] },
                    "+",
                    childrenToHide.length))))));
};
const AvatarGroupSelector = (props) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return React.createElement(AvatarGroupV2, Object.assign({}, propsWithoutLegacy));
    }
    return (React.createElement(AvatarGroup, Object.assign({}, propsWithoutLegacy, legacyProps)));
};
AvatarGroupSelector.displayName = "AvatarGroup";
export { AvatarGroupSelector as AvatarGroup };
//# sourceMappingURL=AvatarGroup.js.map
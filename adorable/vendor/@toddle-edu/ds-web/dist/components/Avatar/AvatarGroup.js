import React from "react";
import cx from "classnames";
import { AvatarV2 } from "./Avatar";
import { Tooltip } from "../../deprecated/Tooltip";
import { detectTouchDevice, noop, getNumberFromString, } from "../../Utils/commonHelpers";
const SizeMarginMap = {
    "xxx-small": "-ml-1",
    "xx-small": "-ml-1.5",
    "x-small": "-ml-1",
    small: "-ml-2",
    medium: "-ml-3",
    large: "-ml-4",
    "x-large": "-ml-4",
};
const SizeFontSizeStyleMapping = {
    "xxx-small": { fontSize: "7px" },
    "xx-small": { fontSize: "8px" },
    "x-small": { fontSize: "10px" },
    small: { fontSize: "14px" },
    medium: { fontSize: "16px" },
    large: { fontSize: "20px" },
    "x-large": { fontSize: "22px" },
};
const colors = [
    "violet",
    "blue",
    "yellow",
    "pink",
    "teal",
    "purple",
];
export const AvatarGroupV2 = (props) => {
    const { children, iconType, max = 2, shape, size = "small", theme = "light", showTooltip = true, onClick = noop, disabled = false, ["aria-label"]: ariaLabel, } = props;
    const isTouchDevice = detectTouchDevice();
    const avatarActionTrigger = isTouchDevice ? "click" : "hover";
    const childrenArray = React.Children.toArray(children).map((child, index) => {
        const _child = child;
        const className = cx({
            [SizeMarginMap[size]]: index !== 0,
        });
        const childColor = _child.props.color
            ? _child.props.color
            : colors[getNumberFromString(_child.props.id) % colors.length];
        return React.cloneElement(_child, {
            color: childColor,
            iconType,
            size,
            shape,
            theme,
            className,
            disabled: disabled,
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
            .filter((child) => child.props.name && child.props.name.length > 0)
            .map((child) => child.props.name);
        return avatarNames.length > 0
            ? avatarNames.join(", ")
            : `Avatar group of ${avatarsLength} people`;
    };
    return (React.createElement(Tooltip, { dsVersion: "2.0", visible: showTooltip, trigger: [avatarActionTrigger], getTooltipContainer: (node) => {
            return node;
        }, destroyTooltipOnScroll: false, overlayInnerStyle: { overflowY: "auto" }, tooltip: React.createElement("div", { className: "whitespace-pre-wrap max-h-32" }, avatarTooltip) },
        React.createElement("div", { "aria-label": getAriaLabel(), onClick: onClick, className: "inline-flex", "data-ds-version": "2.0" },
            childrenToShow,
            hasHiddenAvatars && (React.createElement(AvatarV2, { size: size, shape: shape, theme: theme, className: SizeMarginMap[size], disabled: disabled },
                React.createElement("span", { style: SizeFontSizeStyleMapping[size] },
                    "+",
                    childrenToHide.length))))));
};
//# sourceMappingURL=AvatarGroup.js.map
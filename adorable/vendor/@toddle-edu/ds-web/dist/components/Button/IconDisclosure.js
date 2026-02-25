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
import React, { forwardRef } from "react";
import cx from "classnames";
import { noop } from "../../Utils/commonHelpers";
import { IconButtonV2 } from "./IconButton";
import { CaretDownFilled, CaretUpFilled, } from "@toddle-edu/ds-icons";
import { ButtonIconSizeMap, buttonBadgeSizeMap, } from "./helpers/ButtonSize";
import { iconVariantForIconButtonV2, iconVariantForIconButtonV2Activated, } from "./helpers/ButtonV2CommonStyles";
import { Badge } from "../../deprecated/Badge";
import { getIconName } from "./helpers/Utils";
export const IconDisclosureV2 = forwardRef((_a, ref) => {
    var { size = "medium", onClick = noop, variant = "primary", type = "fill", disabled = false, icon, style = {}, isActivated = false, testId, shouldStopPropagation = false, badgeProps = {} } = _a, rest = __rest(_a, ["size", "onClick", "variant", "type", "disabled", "icon", "style", "isActivated", "testId", "shouldStopPropagation", "badgeProps"]);
    const ariaLabel = rest["aria-label"] || (icon && getIconName(icon));
    const combinedIconProps = {
        icon,
        disabled,
        size: ButtonIconSizeMap[size] || "xx-small",
        bagdeSize: buttonBadgeSizeMap[size],
        isActivated,
        buttonVariant: variant,
        buttonType: type,
        badgeProps,
    };
    return (React.createElement(IconButtonV2, Object.assign({}, rest, { "aria-label": ariaLabel, icon: React.createElement(CombinedIcons, Object.assign({}, combinedIconProps)), size: size, onClick: onClick, variant: variant, type: type, style: Object.assign({ width: "unset" }, style), ref: ref, disabled: disabled, isActivated: isActivated, testId: testId, shouldStopPropagation: shouldStopPropagation, "aria-expanded": isActivated })));
});
const leftIconMarginMap = {
    "x-small": "mr-2",
    "xx-small": "mr-1.5",
    "xxx-small": "mr-1",
    "xxxx-small": "mr-1",
};
const CombinedIcons = ({ size, disabled, isActivated, icon, bagdeSize, style = {}, className = "", buttonVariant, buttonType, badgeProps = {}, }) => {
    var _a, _b;
    const isBadgePresent = typeof badgeProps.value === "number";
    const leftIconClasses = cx({
        [leftIconMarginMap[size]]: icon && !isBadgePresent,
    });
    const iconsContainerClasses = cx("flex items-center", isBadgePresent && "gap-1");
    const iconSize = size;
    const getIconClasses = () => {
        if (disabled)
            return "icon-disabled";
        else if (isActivated)
            return iconVariantForIconButtonV2Activated[buttonVariant][buttonType];
        else
            return iconVariantForIconButtonV2[buttonVariant][buttonType];
    };
    const getCaratDownIconClasses = () => {
        const isNeutralPlainOrOutlined = buttonVariant === "neutral" &&
            (buttonType === "outlined" || buttonType === "plain");
        if (disabled)
            return "icon-disabled";
        else if (isNeutralPlainOrOutlined)
            return "icon-secondary group-hover/btn:icon-hover";
        else
            return "icon-reverse";
    };
    return (React.createElement("div", { className: iconsContainerClasses },
        icon &&
            React.cloneElement(icon, {
                disabled,
                size: iconSize || "xx-small",
                style,
                className: cx(leftIconClasses, getIconClasses(), (_a = icon.props) === null || _a === void 0 ? void 0 : _a.className),
            }),
        isBadgePresent && (React.createElement(Badge, Object.assign({}, badgeProps, { disabled: disabled, size: bagdeSize, dsVersion: "2.0", shape: (_b = badgeProps.shape) !== null && _b !== void 0 ? _b : "square" }))),
        isActivated ? (React.createElement(CaretUpFilled, { disabled: disabled, size: iconSize, style: style, className: cx(getIconClasses(), className) })) : (React.createElement(CaretDownFilled, { disabled: disabled, size: iconSize, style: style, className: cx(getCaratDownIconClasses(), className) }))));
};
IconDisclosureV2.displayName = "IconDisclosure";
//# sourceMappingURL=IconDisclosure.js.map
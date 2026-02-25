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
import React, { forwardRef, useRef } from "react";
import cx from "classnames";
import { ButtonIconSizeMap, compactIconButtonSizeMap, buttonBadgeSizeMap, iconButtonSizeMap, iconButtonV2BorderRadiusMap, nonOutlinedIconButtonV2PaddingMap, outlinedIconButtonV2PaddingMap, } from "./helpers/ButtonSize";
import { buttonClassMapDisabled, iconButtonV2ClassMap, iconButtonV2ClassMapActivated, iconButtonV2ClassMapDisabled, iconVariantForIconButtonV2, iconVariantForIconButtonV2Activated, } from "./helpers/ButtonV2CommonStyles";
import { noop } from "lodash";
import { getTestId, getShortcutEqualityStatus, fallbackShortcutObject, fallbackPressedKey, EQUAL, } from "../../Utils/commonHelpers";
import mergeRefs from "../../Utils/mergeRefs";
import { Badge } from "../../deprecated/Badge";
import useKeyboardShortcuts from "../../hooks/useKeyboardShortcuts";
import { useKeyboardShortcutsContext } from "../../Utils/KeyboardShortcutsContext";
import _first from "lodash/first";
import { getIconName } from "./helpers/Utils";
export const IconButtonV2 = forwardRef((_a, ref) => {
    var _b, _c;
    var { size = "medium", onClick = noop, onKeyDown = noop, onKeyUp = noop, variant = "primary", disabled = false, icon, style = {}, isFullWidth = false, isActivated = false, className, testId, shouldStopPropagation = false, isCompact = false, type = "fill", badgeProps = {
        shape: "square",
    }, shortcut } = _a, rest = __rest(_a, ["size", "onClick", "onKeyDown", "onKeyUp", "variant", "disabled", "icon", "style", "isFullWidth", "isActivated", "className", "testId", "shouldStopPropagation", "isCompact", "type", "badgeProps", "shortcut"]);
    const isIconBadgeComponent = !!(icon === null || icon === void 0 ? void 0 : icon.props.children); // Checks if icon is an instance of Badge
    // use explicit prop or fallback to icon name
    const ariaLabel = rest["aria-label"] || getIconName(icon);
    const iconButtonStylingClasses = (() => {
        if (disabled)
            return iconButtonV2ClassMapDisabled[type];
        else if (isActivated)
            return iconButtonV2ClassMapActivated[variant][type];
        else
            return iconButtonV2ClassMap[variant][type];
    })();
    const iconButtonPaddingClasses = (() => {
        if (type === "outlined")
            return outlinedIconButtonV2PaddingMap[size];
        return nonOutlinedIconButtonV2PaddingMap[size];
    })();
    const iconBadgeGapMap = {
        large: "gap-2",
        medium: "gap-1.5",
        small: "gap-1",
        "x-small": "gap-1",
    };
    const iconButtonClasses = cx("inline-flex justify-center items-center group/btn", "keyboard-focus-ring", isCompact ? compactIconButtonSizeMap[size] : iconButtonSizeMap[size], iconButtonV2BorderRadiusMap[size], iconButtonStylingClasses, isCompact && "compact", disabled ? "cursor-not-allowed" : "cursor-pointer", {
        "w-full": isFullWidth,
        [iconBadgeGapMap[size]]: badgeProps.value,
    }, iconButtonPaddingClasses, className);
    const getIconSize = () => {
        return ButtonIconSizeMap[size] || "xx-small";
    };
    const getIconClasses = () => {
        var _a, _b;
        if (disabled)
            return buttonClassMapDisabled;
        if (isIconBadgeComponent || !((_a = icon === null || icon === void 0 ? void 0 : icon.props) === null || _a === void 0 ? void 0 : _a.variant))
            if (isActivated)
                return iconVariantForIconButtonV2Activated[variant][type];
            else
                return iconVariantForIconButtonV2[variant][type];
        else
            return (_b = icon === null || icon === void 0 ? void 0 : icon.props) === null || _b === void 0 ? void 0 : _b.variant;
    };
    const iconProps = {
        disabled,
        size: getIconSize(),
        className: cx((_b = icon === null || icon === void 0 ? void 0 : icon.props) === null || _b === void 0 ? void 0 : _b.className, getIconClasses()),
    };
    const buttonInternalRef = useRef(null);
    const handleShortcuts = (pressedKeys) => {
        var _a, _b, _c;
        const pressedKey = (_a = _first(pressedKeys)) !== null && _a !== void 0 ? _a : fallbackPressedKey;
        const shortcutEqualityStatus = getShortcutEqualityStatus(shortcut !== null && shortcut !== void 0 ? shortcut : fallbackShortcutObject, pressedKey);
        if (shortcutEqualityStatus === EQUAL) {
            (_c = (_b = buttonInternalRef === null || buttonInternalRef === void 0 ? void 0 : buttonInternalRef.current) === null || _b === void 0 ? void 0 : _b.click) === null || _c === void 0 ? void 0 : _c.call(_b);
            return true;
        }
        return false;
    };
    const { areShortcutsEnabled } = useKeyboardShortcutsContext();
    useKeyboardShortcuts({
        handleShortcuts,
        areShortcutsEnabled: areShortcutsEnabled && !!shortcut,
    });
    const handleEventPropagation = (e) => {
        if (shouldStopPropagation) {
            e.stopPropagation();
        }
    };
    const mergedRef = mergeRefs(ref, buttonInternalRef);
    return (React.createElement("button", Object.assign({ "data-ds-version": "2.0" }, rest, { onClick: (e) => {
            handleEventPropagation(e);
            onClick(e);
        }, onKeyDown: (e) => {
            handleEventPropagation(e);
            onKeyDown(e);
        }, onKeyUp: (e) => {
            handleEventPropagation(e);
            onKeyUp(e);
        }, ref: mergedRef, className: iconButtonClasses, style: style, disabled: disabled, "aria-label": ariaLabel, "data-test-id": getTestId({ testId: testId, appendText: "button" }) }),
        icon &&
            React.cloneElement(icon, isIconBadgeComponent
                ? {
                    iconProps,
                }
                : Object.assign({}, iconProps)),
        !!badgeProps.value && (React.createElement(Badge, Object.assign({}, badgeProps, { disabled: disabled, size: buttonBadgeSizeMap[size], dsVersion: "2.0", shape: (_c = badgeProps.shape) !== null && _c !== void 0 ? _c : "square" })))));
});
IconButtonV2.displayName = "IconButton";
//# sourceMappingURL=IconButton.js.map
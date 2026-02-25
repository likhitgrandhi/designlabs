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
import { noop } from "lodash";
import { getTestId } from "../../Utils/commonHelpers";
import _first from "lodash/first";
import { buttonBadgeSizeMap, ButtonIconSizeMap, ButtonSizeMap, InlineButtonRadius, } from "./helpers/ButtonSize";
import { buttonTypographyMap, iconVariantMapForButton, iconVariantMapForButtonActivated, buttonClassMap, buttonClassMapActivated, buttonClassMapDisabled, } from "./helpers/ButtonV2CommonStyles";
import useKeyboardShortcuts from "../../hooks/useKeyboardShortcuts";
import { useKeyboardShortcutsContext } from "../../Utils/KeyboardShortcutsContext";
import mergeRefs from "../../Utils/mergeRefs";
import { Badge } from "../../deprecated/Badge";
import { Tooltip } from "../../deprecated/Tooltip";
import useTooltipVisibilityObserver from "../../hooks/useTooltipVisibilityObserver";
export const ButtonV2 = forwardRef((_a, ref) => {
    var { size = "medium", variant = "primary", type = "fill", disabled = false, icon, children, className, isFullWidth = false, isActivated = false, rightIcon, testId, onClick = noop, onKeyDown = noop, onKeyUp = noop, shouldStopPropagation = false, shortcut, showShortcutBadge = false } = _a, rest = __rest(_a, ["size", "variant", "type", "disabled", "icon", "children", "className", "isFullWidth", "isActivated", "rightIcon", "testId", "onClick", "onKeyDown", "onKeyUp", "shouldStopPropagation", "shortcut", "showShortcutBadge"]);
    // Extracting maxWidth from rest props to truncate the text, if maxWidth is provided
    const { style: { maxWidth } = {} } = rest;
    const getDisabledStyles = () => {
        const isNeutralInline = variant === "neutral" && type === "inline";
        if (isNeutralInline) {
            return "text-disabled underline";
        }
        return buttonClassMapDisabled[type];
    };
    const buttonStylingClasses = (() => {
        if (disabled)
            return getDisabledStyles();
        if (isActivated)
            return buttonClassMapActivated[variant][type];
        return buttonClassMap[variant][type];
    })();
    const internalButtonRef = useRef(null);
    const buttonTextRef = useRef(null);
    const showTooltipOnText = useTooltipVisibilityObserver({
        elementRef: buttonTextRef,
        dependencies: [children],
    });
    const iconToLabelSpacing = size === "large" ? "gap-2" : "gap-1.5";
    const buttonClasses = cx("flex items-center group/btn", iconToLabelSpacing, buttonStylingClasses, {
        [ButtonSizeMap[size]]: type !== "inline",
        [`px-0.5 ${InlineButtonRadius[size]}`]: type === "inline",
        "w-full": isFullWidth,
        "justify-center": isFullWidth && !rightIcon,
        "justify-between": isFullWidth && rightIcon,
    }, disabled ? "cursor-not-allowed" : "cursor-pointer", "keyboard-focus-ring", { "min-w-0": maxWidth }, className);
    const buttonTextClasses = cx("items-center empty:ml-0", buttonTypographyMap[size], maxWidth ? "truncate" : "flex");
    const leftContentClasses = cx("flex items-center flex-1", iconToLabelSpacing, {
        "justify-center": isFullWidth && !rightIcon,
        truncate: maxWidth,
    });
    const getIconVariant = (propVariant) => {
        if (propVariant)
            return propVariant;
        else if (isActivated)
            return iconVariantMapForButtonActivated[variant][type];
        else
            return iconVariantMapForButton[variant][type];
    };
    const handleShortcuts = (pressedKeys) => {
        var _a, _b;
        const { code, shiftKey, altKey, ctrlKey, metaKey } = (_a = _first(pressedKeys)) !== null && _a !== void 0 ? _a : {
            code: "",
            shiftKey: false,
            altKey: false,
            metaKey: false,
            ctrlKey: false,
        };
        const { code: shortcutCode, shiftKey: shortcutShiftKey = false, altKey: shortcutAltKey = false, metaKey: shortcutMetaKey = false, ctrlKey: shortcutCtrlKey = false, } = shortcut !== null && shortcut !== void 0 ? shortcut : {
            code: "",
            shiftKey: false,
            altKey: false,
            metaKey: false,
            ctrlKey: false,
        };
        if (code === shortcutCode &&
            shiftKey == shortcutShiftKey &&
            altKey == shortcutAltKey &&
            ctrlKey == shortcutCtrlKey &&
            metaKey == shortcutMetaKey) {
            (_b = internalButtonRef === null || internalButtonRef === void 0 ? void 0 : internalButtonRef.current) === null || _b === void 0 ? void 0 : _b.click();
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
    const combinedRef = mergeRefs(internalButtonRef, ref);
    const displayShortcutBadge = areShortcutsEnabled && showShortcutBadge && (shortcut === null || shortcut === void 0 ? void 0 : shortcut.code);
    return (React.createElement("button", Object.assign({ "data-ds-version": "2.0" }, rest, { ref: combinedRef, className: buttonClasses, onClick: (e) => {
            handleEventPropagation(e);
            onClick(e);
        }, onKeyDown: (e) => {
            handleEventPropagation(e);
            onKeyDown(e);
        }, onKeyUp: (e) => {
            handleEventPropagation(e);
            onKeyUp(e);
        }, disabled: disabled, "data-test-id": getTestId({ testId: testId, appendText: "button" }) }),
        (icon || children) && (React.createElement("span", { className: leftContentClasses },
            icon &&
                React.cloneElement(icon, {
                    disabled,
                    size: ButtonIconSizeMap[size] || "xx-small",
                    variant: getIconVariant(icon.props.variant),
                    className: cx("flex-shrink-0", icon.props.className),
                }),
            children && (React.createElement(Tooltip, { tooltip: children, visible: !!maxWidth && showTooltipOnText, overlayInnerStyle: { maxWidth: "280px" }, dsVersion: "2.0" },
                React.createElement("span", { className: buttonTextClasses, ref: buttonTextRef }, children))))),
        displayShortcutBadge && (React.createElement(Badge, { type: "shortcut", disabled: disabled, shape: "square", dsVersion: "2.0", size: buttonBadgeSizeMap[size], shortcut: shortcut })),
        rightIcon &&
            React.cloneElement(rightIcon, {
                disabled,
                variant: getIconVariant(rightIcon.props.variant),
                size: ButtonIconSizeMap[size] || "xx-small",
                className: cx("flex-shrink-0", rightIcon.props.className),
            })));
});
ButtonV2.displayName = "ButtonV2";
//# sourceMappingURL=Button.js.map
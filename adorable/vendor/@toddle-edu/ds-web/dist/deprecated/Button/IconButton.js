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
// TODO: absolute import for Utils
import { noop, IconVariantForButtonMap, IconButtonIconSizeMap, getTestId, IconVariantActivatedForButtonMap, splitLegacyProps, } from "../../Utils/commonHelpers";
import { iconButtonDisabledStyleMap, iconButtonVariantStyleMap, iconButtonVariantActivatedStyleMap, } from "./commonStyles";
import { useDSContext } from "../../Utils/DSContext";
import { IconButtonV2, isV2CompatibleVariant, getIconName, } from "../../components/Button";
const IconButtonSizeMap = {
    large: "w-12 h-12 p-3 rounded-2",
    medium: "w-10 h-10 p-2.5 rounded-1.5",
    small: "w-8 h-8 p-2 rounded-1",
    "x-small": "w-6 h-6 p-1 rounded-1",
    "xx-small": "w-5 h-5 p-0.5 rounded-1",
    "xxx-small": "w-4 h-4 p-0.5 rounded-0.5",
};
const compactButtonSizeMap = {
    large: "w-8 h-8 p-1 rounded-2",
    medium: "w-6 h-6 p-0.5 rounded-1.5",
    small: "w-5 h-5 p-0.5 rounded-1",
    "x-small": "w-4 h-4 p-0.5 rounded-1",
    "xx-small": "w-3 h-3 p-0.5 rounded-0.5",
    "xxx-small": "w-2 h-2 p-0.5 rounded-0.5",
};
const IconVariantForIconButtonMap = Object.assign({}, IconVariantForButtonMap);
const getIconVariant = (variant, isActivated, theme) => {
    if (isActivated &&
        [
            "plain-default",
            "plain-subtle",
            "outlined-subtle",
            "plain",
            "outlined",
        ].includes(variant)) {
        return IconVariantActivatedForButtonMap[theme][variant];
    }
    else {
        return IconVariantForIconButtonMap[theme][variant];
    }
};
const IconButton = forwardRef((_a, ref) => {
    var { size = "medium", onClick = noop, onKeyDown = noop, onKeyUp = noop, variant = "primary", disabled = false, icon, style = {}, isFullWidth = false, isActivated = false, className, testId, shouldStopPropagation = false, theme = "light", isCompact = false, type = "fill" } = _a, rest = __rest(_a, ["size", "onClick", "onKeyDown", "onKeyUp", "variant", "disabled", "icon", "style", "isFullWidth", "isActivated", "className", "testId", "shouldStopPropagation", "theme", "isCompact", "type"]);
    const isIconBadgeComponent = !!(icon === null || icon === void 0 ? void 0 : icon.props.children); // Checks if icon is an instance of Badge
    const isPlainOrOutlinedVariant = (() => {
        const validVariants = new Set([
            "plain-default",
            "plain-subtle",
            "outlined-subtle",
            "plain",
            "outlined",
        ]);
        return validVariants.has(variant);
    })();
    const iconButtonClasses = cx("inline-flex justify-center items-center group/btn focus-visible:outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-interactiveTwoDefault", variant === "outlined"
        ? theme === "dark"
            ? ""
            : "focus-visible:ring-offset-1"
        : "focus-visible:ring-offset-1", theme === "dark" && "ring-offset-surfaceDark", isCompact ? compactButtonSizeMap[size] : IconButtonSizeMap[size], disabled
        ? iconButtonDisabledStyleMap[theme][variant]
        : isActivated
            ? iconButtonVariantActivatedStyleMap[theme][variant]
            : iconButtonVariantStyleMap[theme][variant], disabled ? "cursor-not-allowed" : "cursor-pointer", {
        "w-full": isFullWidth,
    }, className);
    const iconProps = {
        size: isIconBadgeComponent
            ? IconButtonIconSizeMap[size] || "xx-small"
            : icon.props.size || IconButtonIconSizeMap[size] || "xx-small",
        variant: isIconBadgeComponent
            ? getIconVariant(variant, isActivated, theme)
            : icon.props.variant || getIconVariant(variant, isActivated, theme),
        className: cx(((icon.props && !icon.props.variant) || isIconBadgeComponent) &&
            !disabled &&
            !isActivated && {
            "group-hover/btn:text-iconHover": isPlainOrOutlinedVariant && theme === "light",
            "group-hover/btn:text-iconOnHover": isPlainOrOutlinedVariant && theme === "dark",
            "text-iconOnSubtle group-hover/btn:text-iconOnHover": variant === "dark",
            "group-hover/btn:text-iconDefault": variant === "plain" && theme === "light",
        }, {
            "!text-iconOnDisabled": disabled && theme === "dark",
            "!text-iconDisabled": disabled && theme === "light",
        }, { "text-iconOn": variant === "dark" && !disabled && isActivated }),
        theme: theme,
    };
    const handleEventPropagation = (e) => {
        if (shouldStopPropagation) {
            e.stopPropagation();
        }
    };
    // use explicit prop or fallback to icon name
    const ariaLabel = rest["aria-label"] || getIconName(icon);
    return (React.createElement("button", Object.assign({ "data-ds-version": "1.0" }, rest, { "aria-label": ariaLabel, onClick: (e) => {
            handleEventPropagation(e);
            onClick(e);
        }, onKeyDown: (e) => {
            handleEventPropagation(e);
            onKeyDown(e);
        }, onKeyUp: (e) => {
            handleEventPropagation(e);
            onKeyUp(e);
        }, ref: ref, className: iconButtonClasses, style: style, disabled: disabled, "data-test-id": getTestId({ testId: testId, appendText: "button" }) }), icon &&
        React.cloneElement(icon, isIconBadgeComponent
            ? {
                iconProps,
            }
            : Object.assign({}, iconProps))));
});
const IconButtonSelector = forwardRef((props, ref) => {
    var _a;
    const { dsVersion: contextDsVersion } = useDSContext();
    const { dsVersion, size = "medium" } = props, rest = __rest(props, ["dsVersion", "size"]);
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    const iconButtonSizeV2 = [
        "large",
        "medium",
        "small",
        "x-small",
    ].includes(size)
        ? size
        : "medium";
    const variantV2 = isV2CompatibleVariant(rest === null || rest === void 0 ? void 0 : rest.variant);
    if (finalDsVersion === "2.0") {
        return (React.createElement(IconButtonV2, Object.assign({}, propsWithoutLegacy, { ref: ref, size: iconButtonSizeV2, variant: variantV2 })));
    }
    return (React.createElement(IconButton, Object.assign({}, propsWithoutLegacy, { ref: ref, size: size }, legacyProps)));
});
IconButtonSelector.displayName = "IconButton";
export { IconButtonSelector as IconButton };
IconButton.displayName = "IconButton";
//# sourceMappingURL=IconButton.js.map
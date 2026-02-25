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
import { ButtonIconSizeMap, IconVariantForButtonMap, IconVariantActivatedForButtonMap, getTestId, noop, splitLegacyProps, } from "../../Utils/commonHelpers";
import { commonButtonStyles, iconButtonVariantStyleMap, iconButtonDisabledStyleMap, iconButtonVariantActivatedStyleMap, } from "./commonStyles";
import { useDSContext } from "../../Utils/DSContext";
import { ButtonV2, isV2CompatibleVariant, } from "../../components/Button";
const unstyledButtonVariantsMap = {
    inline: "",
    "inline-subtle": "",
    "inline-destructive": "",
    "inline-progressive": "",
    link: "",
    "link-progressive": "",
    "link-destructive": "",
    "link-warning": "",
};
const ButtonVariantStyleMap = {
    light: Object.assign(Object.assign(Object.assign({}, iconButtonVariantStyleMap["light"]), unstyledButtonVariantsMap), { inline: "", "inline-subtle": "", "inline-progressive": "", "inline-destructive": "" }),
    dark: Object.assign(Object.assign(Object.assign({}, iconButtonVariantStyleMap["dark"]), unstyledButtonVariantsMap), { inline: "", "inline-subtle": "", "inline-progressive": "", "inline-destructive": "" }),
};
const ButtonVariantActivatedStyleMap = {
    light: Object.assign(Object.assign({}, iconButtonVariantActivatedStyleMap["light"]), unstyledButtonVariantsMap),
    dark: Object.assign(Object.assign({}, iconButtonVariantActivatedStyleMap["dark"]), unstyledButtonVariantsMap),
};
const ButtonDisabledStyleMap = {
    light: Object.assign(Object.assign({}, iconButtonDisabledStyleMap["light"]), unstyledButtonVariantsMap),
    dark: Object.assign(Object.assign({}, iconButtonDisabledStyleMap["dark"]), unstyledButtonVariantsMap),
};
const ButtonSizeMap = {
    large: "h-12 rounded-2",
    medium: "h-10 rounded-1.5",
    small: "h-8 rounded-1",
};
const ButtonTextSizeMap = {
    large: "text-label-2",
    medium: "text-label-2",
    small: "text-label-3",
};
const ButtonTextVariantMap = {
    light: {
        primary: "text-textOn",
        progressive: "text-textOn",
        "toddle-buddy": "text-textOn",
        destructive: "text-textOn",
        outlined: "text-textDefault",
        dismissive: "text-textDefault",
        "outlined-subtle": "text-textSubtle group-hover/btn:text-textDefault",
        plain: "text-textSubtle group-hover/btn:text-textDefault",
        on: "text-textDefault",
        dark: "",
        inline: "text-textSubtle group-hover/btn:text-textDefault",
        "inline-subtle": "",
        "inline-progressive": "text-interactiveTwoDefault group-hover/btn:text-interactiveTwoHover",
        "inline-destructive": "text-interactiveOneDefault group-hover/btn:text-interactiveOneHover",
        "plain-default": "text-textDefault",
        "plain-subtle": "text-textDefault",
        link: "text-textSubtle group-hover/btn:text-textDefault underline",
        "link-progressive": "text-interactiveInformationDefault group-hover/btn:text-interactiveInformationHover underline",
        "link-destructive": "text-interactiveOneDefault group-hover/btn:text-interactiveOneHover underline",
        "link-warning": "text-interactiveWarningDefault group-hover/btn:text-interactiveWarningHover underline",
    },
    dark: {
        primary: "text-textOn",
        progressive: "text-textOn",
        "toddle-buddy": "text-textOn",
        destructive: "text-textOn",
        outlined: "text-textOn",
        dismissive: "text-textDefault",
        "outlined-subtle": "text-textOnSubtle group-hover/btn:text-textOn",
        plain: "text-textOnSubtle group-hover/btn:text-textOnDefault",
        on: "text-textDefault",
        dark: "",
        inline: "text-textOnSubtle group-hover/btn:text-textOn",
        "inline-subtle": "",
        "inline-progressive": "text-interactiveTwoDefault group-hover/btn:text-interactiveTwoHover",
        "inline-destructive": "text-interactiveOneDefault group-hover/btn:text-interactiveOneHover",
        "plain-default": "text-textDefault",
        "plain-subtle": "text-textDefault",
        link: "text-textSubtle group-hover/btn:text-textDefault underline",
        "link-progressive": "text-interactiveInformationDefault group-hover/btn:text-interactiveInformationHover underline",
        "link-destructive": "text-interactiveOneDefault group-hover/btn:text-interactiveOneHover underline",
        "link-warning": "text-interactiveWarningDefault group-hover/btn:text-interactiveWarningHover underline",
    },
};
const ButtonTextVariantActivatedMap = {
    light: {
        primary: "text-textOn",
        progressive: "text-textOn",
        "toddle-buddy": "text-textOn",
        destructive: "text-textOn",
        outlined: "text-textDefault",
        dismissive: "text-textDefault",
        "outlined-subtle": "text-textDefault",
        plain: "text-textDefault",
        on: "text-textDefault",
        dark: "",
        inline: "",
        "inline-subtle": "",
        "inline-destructive": "",
        "inline-progressive": "",
        "plain-default": "text-interactiveThreeDefault",
        "plain-subtle": "text-interactiveThreeDefault",
        link: "text-textSubtle underline",
        "link-progressive": "text-interactiveInformationDefault underline",
        "link-destructive": "text-interactiveOneDefault underline",
        "link-warning": "text-interactiveWarningDefault underline",
    },
    dark: {
        primary: "text-textOn",
        progressive: "text-textOn",
        "toddle-buddy": "text-textOn",
        destructive: "text-textOn",
        outlined: "text-textOn",
        dismissive: "text-textDefault",
        "outlined-subtle": "text-textOn",
        plain: "text-textOnDefault",
        on: "text-textDefault",
        dark: "",
        inline: "text-textOn",
        "inline-subtle": "",
        "inline-destructive": "text-interactiveOneHover",
        "inline-progressive": "text-interactiveTwoHover",
        "plain-default": "text-interactiveThreeDefault",
        "plain-subtle": "text-interactiveThreeDefault",
        link: "text-textSubtle underline",
        "link-progressive": "text-interactiveInformationDefault underline",
        "link-destructive": "text-interactiveOneDefault underline",
        "link-warning": "text-interactiveWarningDefault underline",
    },
};
const getButtonTextVariant = (variant, disabled, isActivated, theme, icon) => {
    //returns string
    if (disabled) {
        return theme === "dark" ? "text-textOnDisabled" : "text-textDisabled";
    }
    else if (isActivated) {
        return ButtonTextVariantActivatedMap[theme][variant];
    }
    else {
        return ButtonTextVariantMap[theme][variant];
    }
};
const Button = forwardRef((_a, ref) => {
    var { size = "medium", variant = "primary", disabled = false, icon, children, className, isFullWidth = false, isActivated = false, rightIcon, testId, onClick = noop, onKeyDown = noop, onKeyUp = noop, shouldStopPropagation = false, theme = "light" } = _a, rest = __rest(_a, ["size", "variant", "disabled", "icon", "children", "className", "isFullWidth", "isActivated", "rightIcon", "testId", "onClick", "onKeyDown", "onKeyUp", "shouldStopPropagation", "theme"]);
    const isLinkButton = [
        "link",
        "link-progressive",
        "link-destructive",
        "link-warning",
    ].includes(variant);
    const buttonClasses = cx("inline-flex items-center", {
        "w-full": isFullWidth,
        "justify-center": isFullWidth && !rightIcon,
        "justify-between": isFullWidth && rightIcon,
        [`py-3 px-4 ${ButtonSizeMap[size]}`]: ![
            "inline",
            "inline-subtle",
            "inline-progressive",
            "inline-destructive",
            "link",
            "link-progressive",
            "link-destructive",
            "link-warning",
        ].includes(variant),
        "rounded-0.5": [
            "inline",
            "inline-subtle",
            "inline-destructive",
            "inline-progressive",
            "link",
            "link-progressive",
            "link-destructive",
            "link-warning",
        ].includes(variant),
        "group/btn": [
            "outlined",
            "outlined-subtle",
            "dismissive",
            "inline",
            "inline-subtle",
            "inline-destructive",
            "inline-progressive",
            "plain",
            "link",
            "link-progressive",
            "link-destructive",
            "link-warning",
        ].includes(variant) && !disabled,
    }, commonButtonStyles, variant === "outlined"
        ? theme === "dark"
            ? ""
            : "focus-visible:ring-offset-1"
        : "focus-visible:ring-offset-1", theme === "dark" && "ring-offset-surfaceDark", disabled
        ? ButtonDisabledStyleMap[theme][variant]
        : isActivated
            ? ButtonVariantActivatedStyleMap[theme][variant]
            : ButtonVariantStyleMap[theme][variant], disabled ? "cursor-not-allowed" : "cursor-pointer", className);
    const leftContentClasses = cx("flex items-center flex-1", {
        "justify-center": isFullWidth && !rightIcon,
    });
    const buttonTextClasses = cx("flex items-center empty:ml-0", ButtonTextSizeMap[size], getButtonTextVariant(variant, disabled, isActivated, theme, icon), {
        "ml-2": icon,
    });
    const iconHoverClasses = cx({
        "group-hover/btn:text-iconHover": ["outlined", "dismissive", "outlined-subtle"].includes(variant) &&
            theme !== "dark",
        "group-hover/btn:text-iconOnHover": ["outlined", "dismissive", "outlined-subtle"].includes(variant) &&
            theme === "dark",
        "group-hover/btn:text-textDefault": ["plain", "inline"].includes(variant) && theme !== "dark",
        "group-hover/btn:text-textOn": ["plain", "inline"].includes(variant) && theme === "dark",
        "group-hover/btn:text-interactiveTwoHover": variant === "inline-progressive",
        "group-hover/btn:text-interactiveOneHover": variant === "inline-destructive",
    });
    const rightIconClasses = cx("ml-2", !disabled && !isActivated && iconHoverClasses);
    const handleEventPropagation = (e) => {
        if (shouldStopPropagation) {
            e.stopPropagation();
        }
    };
    return (React.createElement("button", Object.assign({ "data-ds-version": "1.0" }, rest, { ref: ref, className: buttonClasses, onClick: (e) => {
            handleEventPropagation(e);
            onClick(e);
        }, onKeyDown: (e) => {
            handleEventPropagation(e);
            onKeyDown(e);
        }, onKeyUp: (e) => {
            handleEventPropagation(e);
            onKeyUp(e);
        }, disabled: disabled, "data-test-id": getTestId({ testId: testId, appendText: "button" }), type: "button" }),
        React.createElement("span", { className: leftContentClasses },
            icon &&
                !isLinkButton &&
                React.cloneElement(icon, {
                    disabled,
                    size: icon.props.size || ButtonIconSizeMap[size] || "xx-small",
                    variant: icon.props.variant
                        ? icon.props.variant
                        : isActivated
                            ? IconVariantActivatedForButtonMap[theme][variant]
                            : IconVariantForButtonMap[theme][variant],
                    className: cx(!disabled &&
                        !isActivated &&
                        icon.props &&
                        !(icon === null || icon === void 0 ? void 0 : icon.props.variant) &&
                        iconHoverClasses, "flex-shrink-0"),
                    theme: theme,
                }),
            React.createElement("span", { className: buttonTextClasses }, children)),
        rightIcon &&
            !isLinkButton &&
            React.cloneElement(rightIcon, {
                disabled,
                className: rightIconClasses,
                size: rightIcon.props.size || ButtonIconSizeMap[size] || "xx-small",
                variant: isActivated
                    ? IconVariantActivatedForButtonMap[theme][variant]
                    : IconVariantForButtonMap[theme][variant],
                theme: theme,
            })));
});
const ButtonSelector = forwardRef((_a, ref) => {
    var _b;
    var { dsVersion } = _a, rest = __rest(_a, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const variantV2 = isV2CompatibleVariant(rest.variant);
    const finalDsVersion = (_b = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _b !== void 0 ? _b : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return React.createElement(ButtonV2, Object.assign({}, propsWithoutLegacy, { variant: variantV2, ref: ref }));
    }
    return React.createElement(Button, Object.assign({}, propsWithoutLegacy, legacyProps, { ref: ref }));
});
ButtonSelector.displayName = "Button";
export { ButtonSelector as Button };
Button.displayName = "Button";
//# sourceMappingURL=Button.js.map
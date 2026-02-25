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
import React, { forwardRef, useMemo, useRef, useState, } from "react";
import cx from "classnames";
import { noop, getTestId } from "../../Utils/commonHelpers";
import composeRefs from "@seznam/compose-react-refs";
import { Label } from "../Label/index";
import _ from "lodash";
import { WarningTriangleFilled } from "@toddle-edu/ds-icons";
const inputWrapperSizeStyleMap = {
    small: "h-[28px] px-2 py-1.5 rounded-1",
    medium: "h-[36px] px-2.5 py-2 rounded-1.5",
    large: "h-[44px] px-3 py-2.5 rounded-2",
};
const inputWrapperSpacing = {
    small: "gap-1",
    medium: "gap-1.5",
    large: "gap-2",
};
const iconSizeMap = {
    small: "xxx-small",
    medium: "xx-small",
    large: "x-small",
};
const inputTextSizeMap = {
    small: "text-body-s",
    medium: "text-body",
    large: "text-body-l",
};
//Small & Large Sizes are to be deprecated
const spacingMap = {
    plain: {
        small: "gap-6",
        medium: "gap-6",
        large: "gap-6",
    },
    outlined: {
        small: "gap-1",
        medium: "gap-1.5",
        large: "gap-2",
    },
};
export const TextInputV2 = forwardRef((_a, ref) => {
    var { size = "medium", label, labelSuffix, labelPrefix, titleSuffix, leadingIcon, trailingIcon, disabled = false, error, onTrailingIconClick, onLeadingIconClick = noop, inputSize, type = "text", id: _id, subText, testId, style, variant = "outlined", onBlur = noop, onFocus = noop, trailingIconAriaLabel } = _a, rest = __rest(_a, ["size", "label", "labelSuffix", "labelPrefix", "titleSuffix", "leadingIcon", "trailingIcon", "disabled", "error", "onTrailingIconClick", "onLeadingIconClick", "inputSize", "type", "id", "subText", "testId", "style", "variant", "onBlur", "onFocus", "trailingIconAriaLabel"]);
    const id = useMemo(() => _id || _.uniqueId("text-input_"), [_id]);
    const textFieldContainerClasses = cx("flex", spacingMap[variant][size], {
        "flex-col": variant === "outlined",
        "items-center": variant === "plain",
    });
    const labelContainerClasses = cx("w-full", {
        "max-w-50": variant === "plain",
    });
    const textInputRef = useRef(null);
    const [isInputFocused, setIsInputFocused] = useState(false);
    const handleInputFocus = (e) => {
        setIsInputFocused(true);
        onFocus(e);
    };
    const handleInputBlur = (e) => {
        setIsInputFocused(false);
        onBlur(e);
    };
    const _textInputRef = composeRefs(textInputRef, ref);
    const plainVariantClasses = cx(disabled && "bg-surface-primary-disabled border-none cursor-not-allowed", {
        "hover:bg-surface-primary-hover focus-within:bg-surface-primary-active": !disabled && !error,
        "border-b-1 pb-[7px] !rounded-0 border-semantic-error": error && !disabled,
    });
    const outlinedVariantClasses = cx(disabled ? "bg-surface-primary-disabled" : "bg-surface-primary-enabled", {
        "border text-input border-secondary hover:border-hover focus-within:border-active": !disabled && !error,
        "cursor-not-allowed border border-secondary fill-current": disabled,
        "border border-semantic-error": error && !disabled,
    });
    const inputWrapperClasses = cx("flex w-full items-center group", inputWrapperSizeStyleMap[size], inputWrapperSpacing[size], variant === "outlined" ? outlinedVariantClasses : plainVariantClasses);
    const inputClasses = cx("outline-none border-none flex-1 h-full w-full text-primary", inputTextSizeMap[size], {
        "bg-surface-primary-disabled cursor-not-allowed placeholder:text-disabled": disabled,
        "bg-transparent": variant === "plain" && !disabled,
    }, !disabled && "placeholder:text-placeholder");
    const leadingIconClasses = cx("select-none flex fill-current", disabled ? "cursor-not-allowed" : "cursor-pointer");
    const trailingIconClasses = cx("select-none flex fill-current keyboard-focus-ring rounded-1", disabled ? "cursor-not-allowed" : "cursor-pointer");
    const isTrailingIconFocusable = !disabled && typeof onTrailingIconClick === "function";
    return (React.createElement("div", { "data-ds-version": "2.0", className: textFieldContainerClasses },
        label && (React.createElement("div", { className: labelContainerClasses },
            React.createElement(Label, { label: label, subText: subText, size: size, suffix: labelSuffix, prefix: labelPrefix, titleSuffix: titleSuffix, htmlFor: id }))),
        React.createElement("div", { className: inputWrapperClasses, role: "none", style: Object.assign(Object.assign({}, style), { minWidth: "42px" }), onClick: () => {
                if (!_textInputRef.current)
                    return;
                _textInputRef.current.focus();
            } },
            leadingIcon && (React.createElement("span", { className: leadingIconClasses, onClick: disabled ? noop : onLeadingIconClick, "aria-hidden": true }, React.cloneElement(leadingIcon, {
                // NOTE: this can be improved by using css classes and :focus-within
                className: cx({
                    "!icon-disabled": disabled,
                    "icon-active": isInputFocused && !error && !disabled,
                    "icon-hover": error && !disabled,
                    "icon-secondary": !disabled && !isInputFocused,
                }),
                size: iconSizeMap[size],
            }))),
            React.createElement("input", Object.assign({}, rest, { "aria-invalid": !!error, id: id, type: type, ref: _textInputRef, dir: "auto", className: inputClasses, disabled: disabled, size: inputSize, onFocus: handleInputFocus, onBlur: handleInputBlur, "data-test-id": getTestId({ testId: testId, appendText: "input" }) })),
            error && error.length > 0 && (React.createElement(WarningTriangleFilled, { variant: "critical", size: iconSizeMap[size] })),
            trailingIcon && (React.createElement("button", { className: trailingIconClasses, onKeyDown: (e) => {
                    if (disabled)
                        return;
                    if (e.key === "Enter" || e.key === " ") {
                        onTrailingIconClick === null || onTrailingIconClick === void 0 ? void 0 : onTrailingIconClick(e);
                    }
                }, onClick: disabled ? noop : onTrailingIconClick, tabIndex: isTrailingIconFocusable ? 0 : undefined, "aria-label": trailingIconAriaLabel }, React.cloneElement(trailingIcon, {
                className: cx({
                    "!icon-disabled": disabled,
                    "icon-active": isInputFocused && !error && !disabled,
                    "icon-hover": error && !disabled,
                    "icon-secondary": !disabled && !isInputFocused,
                }),
                size: iconSizeMap[size],
            }))))));
});
TextInputV2.displayName = "TextField";
//# sourceMappingURL=TextInput.js.map
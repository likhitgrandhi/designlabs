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
import React, { forwardRef, useMemo, useRef } from "react";
import cx from "classnames";
import { noop, getTestId, splitLegacyProps, } from "../../../Utils/commonHelpers";
import composeRefs from "@seznam/compose-react-refs";
import { TextInputV2 } from "../../../components/TextInput";
import { useDSContext } from "../../../Utils/DSContext";
import _ from "lodash";
const InputWrapperSizeStyleMap = {
    medium: "h-[38px] p-2",
    large: "h-12.5 p-3",
    "x-large": "h-14.5 p-4",
};
const leadingIconSpacingMap = {
    medium: "mr-2",
    large: "mr-2.5",
    "x-large": "mr-3",
};
const trailingIconSpacingMap = {
    medium: "ml-2",
    large: "ml-3",
    "x-large": "ml-4",
};
const TextInput = forwardRef((_a, ref) => {
    var _b, _c, _d;
    var { size = "medium", label, labelSuffix, leadingIcon, trailingIcon, disabled = false, error, onTrailingIconClick, onLeadingIconClick = noop, inputSize, type = "text", id: _id, subText, testId, style, trailingIconAriaLabel } = _a, rest = __rest(_a, ["size", "label", "labelSuffix", "leadingIcon", "trailingIcon", "disabled", "error", "onTrailingIconClick", "onLeadingIconClick", "inputSize", "type", "id", "subText", "testId", "style", "trailingIconAriaLabel"]);
    const id = useMemo(() => _id || _.uniqueId("text-input_"), [_id]);
    const textFieldContainerClasses = cx("flex flex-col");
    const textInputRef = useRef(null);
    const _textInputRef = composeRefs(textInputRef, ref);
    const isValueEmpty = ((_b = _textInputRef === null || _textInputRef === void 0 ? void 0 : _textInputRef.current) === null || _b === void 0 ? void 0 : _b.value.length) === 0 ||
        ((_d = (_c = rest === null || rest === void 0 ? void 0 : rest.value) === null || _c === void 0 ? void 0 : _c.toString()) === null || _d === void 0 ? void 0 : _d.length) === 0;
    const inputWrapperClasses = cx("flex items-center rounded-1.5", InputWrapperSizeStyleMap[size], {
        "border text-input border-borderSubtle hover:border-borderHover": !disabled && !error,
        "cursor-not-allowed border border-borderSubtle text-textDefault fill-current": disabled,
        "border border-borderCritical hover:border-borderCritical focus-within:border-borderCritical": error && !disabled,
    }, disabled ? "bg-surfaceDisabled" : "bg-surfaceWhite");
    const inputClasses = cx("text-body-1 outline-none border-none flex-1 h-full w-full", {
        "bg-surfaceDisabled cursor-not-allowed placeholder-textPlaceholder text-textDefault": disabled,
        "placeholder-textPlaceholder text-textDefault": !disabled,
    });
    const labelTextClasses = cx("text-textDefault flex flex-col line-height-24", size === "medium" ? "text-label-3" : "text-label-2");
    const subTitleClasses = cx("text-textSubtle", size === "medium" ? "text-body-3" : "text-body-2");
    const leadingIconClasses = cx("select-none flex fill-current", disabled ? "cursor-not-allowed" : "cursor-pointer", leadingIconSpacingMap[size]);
    const trailingIconClasses = cx("select-none cursor-pointer flex fill-current focus:outline-none focus-visible:ring-2 focus-visible:ring-interactiveTwoDefault focus-visible:ring-offset-1 rounded-1", disabled ? "cursor-not-allowed" : "cursor-pointer", trailingIconSpacingMap[size]);
    const isTrailingIconFocusable = !disabled && typeof onTrailingIconClick === "function";
    return (React.createElement("div", { "data-ds-version": "1.0", className: textFieldContainerClasses },
        label && (React.createElement("div", { className: "flex justify-between items-center mb-2" },
            React.createElement("label", { htmlFor: id, className: labelTextClasses },
                React.createElement("div", null, label),
                Boolean(subText === null || subText === void 0 ? void 0 : subText.length) && (React.createElement("span", { className: subTitleClasses }, subText))),
            React.createElement("div", { className: "ml-4" }, labelSuffix))),
        React.createElement("div", { role: "none", className: inputWrapperClasses, style: Object.assign(Object.assign({}, style), { minWidth: "42px" }), onClick: () => {
                if (!_textInputRef.current)
                    return;
                _textInputRef.current.focus();
            } },
            leadingIcon && (React.createElement("span", { className: leadingIconClasses, onClick: disabled ? noop : onLeadingIconClick, "aria-hidden": true }, React.cloneElement(leadingIcon, {
                className: cx({
                    "text-iconDefault": disabled && !isValueEmpty,
                    "!text-iconDisabled": disabled && isValueEmpty,
                }),
            }))),
            React.createElement("input", Object.assign({}, rest, { "aria-invalid": !!error, id: id, type: type, ref: _textInputRef, dir: "auto", className: inputClasses, disabled: disabled, size: inputSize, "data-test-id": getTestId({ testId: testId, appendText: "input" }) })),
            trailingIcon && (React.createElement("button", { className: trailingIconClasses, onKeyDown: (e) => {
                    if (disabled)
                        return;
                    if (e.key === "Enter" || e.key === " ") {
                        onTrailingIconClick === null || onTrailingIconClick === void 0 ? void 0 : onTrailingIconClick(e);
                    }
                }, onClick: disabled ? noop : onTrailingIconClick, tabIndex: isTrailingIconFocusable ? 0 : undefined, "aria-label": trailingIconAriaLabel }, React.cloneElement(trailingIcon, {
                className: cx({
                    "!text-iconDefault": disabled && !isValueEmpty,
                    "!text-iconDisabled": disabled && isValueEmpty,
                }),
            }))))));
});
TextInput.displayName = "TextField";
const TextInputSelector = forwardRef((props, ref) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return (React.createElement(TextInputV2, Object.assign({}, propsWithoutLegacy, { ref: ref })));
    }
    return React.createElement(TextInput, Object.assign({}, propsWithoutLegacy, legacyProps, { ref: ref }));
});
TextInputSelector.displayName = "TextField";
export { TextInputSelector as TextInput };
//# sourceMappingURL=TextInput.js.map
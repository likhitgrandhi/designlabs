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
import React, { useRef, useEffect, useState, forwardRef, useMemo } from "react";
import cx from "classnames";
import { noop, getTestId, splitLegacyProps, } from "../../../Utils/commonHelpers";
import { colors } from "@toddle-edu/ds-theme";
import { uniqueId } from "lodash";
import { CheckboxV2 } from "../../../components/Checkbox";
import { useDSContext } from "../../../Utils/DSContext";
import composeRefs from "@seznam/compose-react-refs";
const checkboxSizeStyleMap = {
    "x-small": { height: "21px", width: "21px" },
    "xx-small": { height: "17.5px", width: "17.5px" },
    "xxx-small": { height: "14px", width: "14px" },
};
const labelSizeStyleMap = {
    "x-small": "text-body-1",
    "xx-small": "text-body-2",
    "xxx-small": "text-body-3",
};
const gapSizeStyleMap = {
    "x-small": "gap-2",
    "xx-small": "gap-1.5",
    "xxx-small": "gap-1",
};
const Checkbox = forwardRef((_a, ref) => {
    var _b;
    var { onChange = noop, disabled = false, size = "xx-small", isIndeterminate = false, style = {}, isChecked = false, labelClassName, inputClassName, checkboxWrapperClassName, className, children, testId, onClick = noop, shouldStopPropagation = false, color, tickVariant = "light", borderVariant = "default", required, "aria-labelledby": ariaLabelledby, "aria-label": ariaLabel, "aria-describedby": ariaDescribedby, "aria-hidden": ariaHidden } = _a, rest = __rest(_a, ["onChange", "disabled", "size", "isIndeterminate", "style", "isChecked", "labelClassName", "inputClassName", "checkboxWrapperClassName", "className", "children", "testId", "onClick", "shouldStopPropagation", "color", "tickVariant", "borderVariant", "required", "aria-labelledby", "aria-label", "aria-describedby", "aria-hidden"]);
    const _checkRef = useRef(null);
    const checkRef = composeRefs(_checkRef, ref);
    const [isCheckboxChecked, setIsCheckboxChecked] = useState(isIndeterminate || isChecked);
    const id = useMemo(() => uniqueId("checkbox_"), []);
    useEffect(() => {
        if (checkRef && checkRef.current) {
            checkRef.current.indeterminate = isIndeterminate;
        }
    }, [isIndeterminate]);
    useEffect(() => {
        var _a, _b;
        setIsCheckboxChecked((_b = (_a = checkRef.current) === null || _a === void 0 ? void 0 : _a.checked) !== null && _b !== void 0 ? _b : false);
    }, [(_b = checkRef.current) === null || _b === void 0 ? void 0 : _b.checked]);
    const labelWrapperClasses = cx("break-words flex items-center select-none group", disabled ? "cursor-not-allowed" : "checkbox-wrapper cursor-pointer", gapSizeStyleMap[size], checkboxWrapperClassName);
    let defaultColor = "#008392", hoverColor = "#016273";
    if (color != undefined && color.background != undefined) {
        defaultColor = color.background;
        hoverColor = color.hover ? color.hover : defaultColor;
    }
    const inputCheckboxClasses = cx("form-checkbox checkbox border-1 rounded-1 focus:outline-none focus:ring-0 focus-visible:ring-2 focus-visible:ring-offset-2", borderVariant === "default"
        ? "border-borderDark"
        : " border-borderDefault", !disabled
        ? "focus:ring-offset-0 group-hover:border-borderDarkHover focus-visible:ring-interactiveTwoDefault"
        : "border-borderDefault bg-surfaceDisabled text-iconDisabled", {
        "checked:border-none": disabled && (isIndeterminate || isChecked),
    }, disabled ? "cursor-not-allowed" : "cursor-pointer", inputClassName);
    const labelClasses = cx("break-words", labelSizeStyleMap[size], disabled
        ? "text-textDisabled"
        : "text-textSubtle group-hover:text-textDefault label", labelClassName);
    const tickVariantFillColorHex = !disabled
        ? tickVariant === "light"
            ? colors.iconOn
            : colors.iconDefault
        : colors.iconOn;
    const checkboxStyles = `
      .${id} .form-checkbox:checked, .${id} .form-checkbox:indeterminate {
        background-color:${defaultColor} !important;
      }
      .${id} .checkbox-wrapper:hover .checkbox:checked,
      .${id} .checkbox-wrapper:hover .checkbox:indeterminate {
        border-color:${hoverColor} !important;
        background-color:${hoverColor} !important;
      }
      ${disabled &&
        (isChecked || isIndeterminate) &&
        `.${id} .form-checkbox:disabled {
            background-color:#b0b0b0 !important;
          }`}`;
    const checkboxPaddingStyleMap = {
        "x-small": "1.5px",
        "xx-small": "1.25px",
        "xxx-small": "1px",
    };
    return (React.createElement("span", { "data-ds-version": "1.0", className: id },
        React.createElement("style", null, checkboxStyles),
        React.createElement("label", Object.assign({}, rest, { className: labelWrapperClasses, style: style, "data-test-id": getTestId({ testId: testId, appendText: "checkbox" }), "data-checked": isCheckboxChecked ? "true" : "false", onClick: (e) => {
                if (shouldStopPropagation) {
                    e.stopPropagation();
                }
                onClick(e);
            } }),
            React.createElement("div", { className: cx("relative flex", className), style: { padding: checkboxPaddingStyleMap[size] } },
                React.createElement("input", { "aria-checked": isIndeterminate ? "mixed" : isChecked, "aria-labelledby": ariaLabelledby !== null && ariaLabelledby !== void 0 ? ariaLabelledby : id, "aria-label": ariaLabel, "aria-describedby": ariaDescribedby, "aria-hidden": ariaHidden, required: required, ref: checkRef, type: "checkbox", onChange: (e) => {
                        onChange(e);
                        setIsCheckboxChecked(e.target.checked);
                    }, className: inputCheckboxClasses, disabled: disabled, checked: isChecked, style: checkboxSizeStyleMap[size] }),
                React.createElement("span", { className: "absolute left-0 right-0 top-0 bottom-0 pointer-events-none" },
                    isChecked && !isIndeterminate && (React.createElement("svg", { "aria-hidden": true, className: "align-top", fill: tickVariantFillColorHex, viewBox: "0 0 18 18", xmlns: "http://www.w3.org/2000/svg" },
                        React.createElement("path", { id: "Vector (Stroke)", fillRule: "evenodd", clipRule: "evenodd", d: "M13.955 5.68558C14.2754 6.00593 14.2754 6.52532 13.955 6.84567L8.4863 12.3144C8.16595 12.6348 7.64655 12.6348 7.3262 12.3144L4.59183 9.58005C4.27147 9.2597 4.27147 8.7403 4.59183 8.41995C4.91218 8.0996 5.43157 8.0996 5.75192 8.41995L7.90625 10.5743L12.795 5.68558C13.1153 5.36522 13.6347 5.36522 13.955 5.68558Z" }))),
                    isIndeterminate && (React.createElement("svg", { "aria-hidden": true, className: "align-top", fill: tickVariantFillColorHex, viewBox: "0 0 20 20", xmlns: "http://www.w3.org/2000/svg" },
                        React.createElement("path", { id: "Vector 829 (Stroke)", fillRule: "evenodd", clipRule: "evenodd", d: "M4.375 10C4.375 9.48223 4.70349 9.0625 5.1087 9.0625H14.8913C15.2965 9.0625 15.625 9.48223 15.625 10C15.625 10.5178 15.2965 10.9375 14.8913 10.9375H5.1087C4.70349 10.9375 4.375 10.5178 4.375 10Z" }))))),
            children && (React.createElement("span", { id: id, "aria-hidden": true, className: labelClasses }, children)))));
});
const CheckboxSelector = forwardRef((props, ref) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return (React.createElement(CheckboxV2, Object.assign({}, propsWithoutLegacy, { ref: ref })));
    }
    return React.createElement(Checkbox, Object.assign({}, propsWithoutLegacy, legacyProps, { ref: ref }));
});
Checkbox.displayName = "Checkbox";
CheckboxSelector.displayName = "Checkbox";
export { CheckboxSelector as Checkbox };
//# sourceMappingURL=Checkbox.js.map
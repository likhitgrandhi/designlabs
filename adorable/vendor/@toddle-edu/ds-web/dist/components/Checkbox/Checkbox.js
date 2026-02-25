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
import { noop, getTestId } from "../../Utils/commonHelpers";
import { uniqueId } from "lodash";
import composeRefs from "@seznam/compose-react-refs";
const checkboxSizeStyleMap = {
    large: { height: "21px", width: "21px" },
    medium: { height: "17.5px", width: "17.5px" },
    small: { height: "14px", width: "14px" },
};
const labelSizeStyleMap = {
    large: "text-body-l",
    medium: "text-body",
    small: "text-body-s",
};
const gapSizeStyleMap = {
    large: "gap-2",
    medium: "gap-1.5",
    small: "gap-1",
};
export const CheckboxV2 = forwardRef((_a, ref) => {
    var _b;
    var { onChange = noop, disabled = false, size = "medium", isIndeterminate = false, style = {}, isChecked = false, labelClassName, inputClassName, checkboxWrapperClassName, className, children, testId, onClick = noop, shouldStopPropagation = false, color, theme = "light", tabIndex = 0, variant = "default", required, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-describedby": ariaDescribedby, "aria-hidden": ariaHidden } = _a, rest = __rest(_a, ["onChange", "disabled", "size", "isIndeterminate", "style", "isChecked", "labelClassName", "inputClassName", "checkboxWrapperClassName", "className", "children", "testId", "onClick", "shouldStopPropagation", "color", "theme", "tabIndex", "variant", "required", "aria-label", "aria-labelledby", "aria-describedby", "aria-hidden"]);
    const _checkRef = useRef(null);
    const checkRef = composeRefs(_checkRef, ref);
    const [isCheckboxChecked, setIsCheckboxChecked] = useState(isIndeterminate || isChecked);
    const id = useMemo(() => uniqueId("checkbox_"), []);
    const containerClass = cx(id, theme);
    useEffect(() => {
        if (checkRef && checkRef.current) {
            checkRef.current.indeterminate = isIndeterminate;
        }
    }, [isIndeterminate, checkRef]);
    useEffect(() => {
        var _a, _b;
        setIsCheckboxChecked((_b = (_a = checkRef.current) === null || _a === void 0 ? void 0 : _a.checked) !== null && _b !== void 0 ? _b : false);
    }, [checkRef, (_b = checkRef.current) === null || _b === void 0 ? void 0 : _b.checked]);
    const labelWrapperClasses = cx("break-words flex items-start select-none group/checkbox", disabled ? "cursor-not-allowed" : "checkbox-wrapper cursor-pointer", gapSizeStyleMap[size], checkboxWrapperClassName);
    let defaultColor = "var(--interactive-secondary)", hoverColor = "var(--interactive-secondary-hover)";
    if (color != undefined && color.background != undefined) {
        defaultColor = color.background;
        hoverColor = color.hover ? color.hover : defaultColor;
    }
    const inputCheckboxClasses = cx("form-checkbox checkbox border-1 rounded-1 keyboard-focus-ring focus-visible:outline-offset-1 !shadow-none bg-surface-primary-enabled ", !disabled
        ? `focus:ring-offset-0 group-hover/checkbox:border-bold-primary`
        : "opacity-40", variant === "subtle" ? "border-primary" : "border-bold-secondary", {
        "checked:border-none": disabled && (isIndeterminate || isChecked),
    }, disabled ? "cursor-not-allowed" : "cursor-pointer", inputClassName);
    const labelClasses = cx("break-words", labelSizeStyleMap[size], disabled ? "opacity-40" : "text-primary", labelClassName);
    const tickColorToken = "var(--icon-reverse)";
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
      opacity: 0.4;
    }`}`;
    const checkboxPaddingStyleMap = {
        large: "1.5px",
        medium: "1.25px",
        small: "1px",
    };
    return (React.createElement("span", { "data-ds-version": "2.0", className: containerClass },
        React.createElement("style", null, checkboxStyles),
        React.createElement("label", Object.assign({}, rest, { className: labelWrapperClasses, style: style, "data-test-id": getTestId({ testId: testId, appendText: "checkbox" }), "data-checked": isCheckboxChecked ? "true" : "false", onClick: (e) => {
                if (shouldStopPropagation) {
                    e.stopPropagation();
                }
                onClick(e);
            } }),
            React.createElement("div", { className: cx("relative flex", className), style: { padding: checkboxPaddingStyleMap[size] } },
                React.createElement("input", { "aria-checked": isIndeterminate ? "mixed" : isChecked, "aria-labelledby": ariaLabelledBy !== null && ariaLabelledBy !== void 0 ? ariaLabelledBy : id, "aria-describedby": ariaDescribedby, "aria-label": ariaLabel, "aria-hidden": ariaHidden, required: required, ref: checkRef, type: "checkbox", onChange: (e) => {
                        onChange(e);
                        setIsCheckboxChecked(e.target.checked);
                    }, className: inputCheckboxClasses, disabled: disabled, checked: isChecked, style: checkboxSizeStyleMap[size], tabIndex: tabIndex }),
                React.createElement("span", { className: "absolute left-0 right-0 top-0 bottom-0 pointer-events-none" },
                    isChecked && !isIndeterminate && (React.createElement("svg", { "aria-hidden": true, className: "align-top", fill: tickColorToken, viewBox: "0 0 22 22", xmlns: "http://www.w3.org/2000/svg" },
                        React.createElement("path", { id: "Vector (Stroke)", fillRule: "evenodd", clipRule: "evenodd", d: "M16.9461 7.02269C17.3305 7.40711 17.3305 8.03039 16.9461 8.41481L10.3836 14.9773C9.99914 15.3617 9.37586 15.3617 8.99144 14.9773L5.71019 11.6961C5.32577 11.3116 5.32577 10.6884 5.71019 10.3039C6.09461 9.91952 6.71789 9.91952 7.10231 10.3039L9.6875 12.8891L15.5539 7.02269C15.9384 6.63827 16.5616 6.63827 16.9461 7.02269Z" }))),
                    isIndeterminate && (React.createElement("svg", { "aria-hidden": true, className: "align-top", fill: tickColorToken, viewBox: "0 0 22 22", xmlns: "http://www.w3.org/2000/svg" },
                        React.createElement("path", { id: "Vector 829 (Stroke)", fillRule: "evenodd", clipRule: "evenodd", d: "M5.09375 11C5.09375 10.4563 5.43866 10.0156 5.86413 10.0156H16.1359C16.5613 10.0156 16.9062 10.4563 16.9062 11C16.9062 11.5437 16.5613 11.9844 16.1359 11.9844H5.86413C5.43866 11.9844 5.09375 11.5437 5.09375 11Z" }))))),
            children && (React.createElement("span", { id: id, "aria-hidden": true, className: labelClasses }, children)))));
});
CheckboxV2.displayName = "Checkbox";
//# sourceMappingURL=Checkbox.js.map
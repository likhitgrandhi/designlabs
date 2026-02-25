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
import { AddOutlined, MinusOutlined } from "@toddle-edu/ds-icons";
import { IconButton } from "../../deprecated/Button";
import { TextInput } from "../../deprecated/TextInput";
import React from "react";
export const StepperInput = (_a) => {
    var { onChange = () => { }, value, min = 0, max, step = 1, placeholder, disabled, error, testId } = _a, _b = `aria-labelledby`, ariaLabelledBy = _a[_b], _c = `aria-describedby`, ariaDescribedBy = _a[_c], rest = __rest(_a, ["onChange", "value", "min", "max", "step", "placeholder", "disabled", "error", "testId", typeof _b === "symbol" ? _b : _b + "", typeof _c === "symbol" ? _c : _c + ""]);
    if (step <= 0) {
        step = 1; // Setting default step value to 1 if step is invalid
    }
    const handleInputChange = (e) => {
        const inputValue = e.target.value;
        if (inputValue === "") {
            // Allow the input to be empty and send undefined when empty
            onChange(undefined);
            return;
        }
        const parsedValue = parseFloat(inputValue);
        if (isNaN(parsedValue)) {
            return;
        }
        onChange(parsedValue);
    };
    const handleIncrement = () => {
        let newValue = value !== null && value !== void 0 ? value : 0;
        if (newValue < min) {
            newValue = min;
        }
        else {
            // Find the nearest multiple of step greater than or equal to the current value
            const remainder = (newValue - min) % step;
            if (remainder !== 0) {
                newValue += step - remainder; // Round up to the nearest valid step
            }
            else {
                // Add the step and round to avoid floating-point precision issues
                newValue = parseFloat((newValue + step).toFixed(10));
            }
            // If the incremented value exceeds max, adjust it to the largest valid step below max
            if (max !== undefined && newValue > max) {
                const stepsBelowMax = Math.floor((max - min) / step);
                newValue = parseFloat((min + stepsBelowMax * step).toFixed(10));
            }
        }
        onChange(newValue);
    };
    const handleDecrement = () => {
        let newValue = value !== null && value !== void 0 ? value : 0;
        // If the value exceeds max, set it to max first
        if (max !== undefined && newValue > max) {
            newValue = max;
        }
        else {
            // Find the nearest multiple of step less than or equal to the current value
            const remainder = (newValue - min) % step;
            if (remainder !== 0) {
                newValue -= remainder; // Round down to the nearest valid step
            }
            else {
                // Subtract the step and round to avoid floating-point precision issues
                newValue = parseFloat((newValue - step).toFixed(10));
            }
            // If the decremented value goes below min, adjust it to the smallest valid step above min
            if (newValue < min) {
                newValue = min;
            }
        }
        onChange(newValue);
    };
    const isDecrementDisabled = disabled || (value !== undefined ? value <= min : false);
    const isIncrementDisabled = disabled || (max !== undefined && value !== undefined && value >= max);
    return (React.createElement("div", { "data-ds-version": "2.0", className: "flex items-end gap-1.5" },
        React.createElement("div", { className: "w-full stepper-input" },
            React.createElement(TextInput, Object.assign({}, rest, { dsVersion: "2.0", placeholder: placeholder, type: "number", min: min, max: max, step: step, value: value !== undefined ? value : "", onChange: handleInputChange, disabled: disabled, error: error, size: "medium", variant: "outlined", "aria-labelledby": ariaLabelledBy, "aria-describedby": ariaDescribedBy, testId: `${testId}-stepper` }))),
        React.createElement(IconButton, { dsVersion: "2.0", icon: React.createElement(MinusOutlined, null), variant: "neutral", type: "outlined", size: "medium", "aria-label": `Decrement by ${step}`, onClick: handleDecrement, disabled: isDecrementDisabled, testId: `${testId}-stepper-decrement` }),
        React.createElement(IconButton, { dsVersion: "2.0", icon: React.createElement(AddOutlined, null), variant: "neutral", type: "outlined", size: "medium", "aria-label": `Increment by ${step}`, onClick: handleIncrement, disabled: isIncrementDisabled, testId: `${testId}-stepper-increment` })));
};
StepperInput.displayName = "StepperInput";
//# sourceMappingURL=StepperInput.js.map
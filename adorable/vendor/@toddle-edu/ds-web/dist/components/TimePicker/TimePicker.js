import React, { cloneElement, forwardRef, isValidElement, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState, } from "react";
import { getTestId, noop } from "../../Utils/commonHelpers";
import cx from "classnames";
import { TimePicker as AntTimePicker } from "antd";
import { Label } from "../Label";
import { ClockOutlined, CloseCircleFilled, RightArrowOutlined, WarningTriangleFilled, } from "@toddle-edu/ds-icons";
import composeRefs from "@seznam/compose-react-refs";
import _ from "lodash";
const closeIcon = React.createElement(CloseCircleFilled, { size: "xx-small", variant: "subtle" });
const format = "h:mm A";
export const TimePickerV3 = forwardRef(({ picker = "time", label, subText, labelSuffix, labelPrefix, titleSuffix, value, disabled = false, onChange = noop, children, showIcon = true, isClearable = false, hasError = false, variant = "outlined", startTime, endTime, placement = "bottomLeft", getPopupContainer, onStartTimeChange, onEndTimeChange, testId, 
// Accessibility props
"aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, "aria-describedby": ariaDescribedBy, "aria-required": ariaRequired, }, ref) => {
    const [selectedTime, setSelectedTime] = useState(value !== null && value !== void 0 ? value : null);
    const [isFocused, setIsFocused] = useState(false);
    const [open, setOpen] = useState(false);
    const uniqueKey = useMemo(() => _.uniqueId("datepicker-"), []);
    const [range, setRange] = useState(() => {
        return {
            start: startTime || null,
            end: endTime || null,
        };
    });
    const timePickerDescriptionId = useMemo(() => _.uniqueId("date-picker-custom-text"), []);
    useEffect(() => {
        setRange({
            start: startTime !== null && startTime !== void 0 ? startTime : null,
            end: endTime !== null && endTime !== void 0 ? endTime : null,
        });
    }, [startTime, endTime]);
    const timePickerRef = useRef(null);
    const combinedRef = composeRefs(ref, timePickerRef);
    const isCustomTriggerClicked = useRef(false);
    useImperativeHandle(ref, () => ({
        focus() {
            setOpen((prev) => {
                if (!timePickerRef.current)
                    return prev;
                timePickerRef.current.focus();
                return true;
            });
        },
        blur() {
            if (!timePickerRef.current)
                return;
            timePickerRef.current.blur();
        },
    }));
    // Determine whether we're in controlled or uncontrolled mode
    const isControlled = value !== undefined;
    // Sync selectedTime with value prop changes
    useEffect(() => {
        setSelectedTime((prevTime) => {
            if (isControlled) {
                // In controlled mode, always sync with the value prop
                return value !== null && value !== void 0 ? value : null;
            }
            return prevTime;
        });
    }, [value, isControlled]);
    // Handle time selection (immediate change when a time is clicked)
    const handleSelect = (newTime) => {
        if (newTime && newTime.isValid()) {
            // Always notify parent via onChange for valid times
            onChange(newTime);
            // Only update internal state in uncontrolled mode
            setSelectedTime((prevTime) => {
                if (!isControlled) {
                    return newTime;
                }
                return prevTime;
            });
        }
    };
    // Handle other changes (e.g., clearing the field)
    const handleChange = (newTime) => {
        // If newTime is null (clearing), pass null to onChange
        // Otherwise, check if it's a valid time
        const isClearing = newTime === null;
        const isValidTime = newTime === null || newTime === void 0 ? void 0 : newTime.isValid();
        const timeToSet = isClearing ? null : isValidTime ? newTime : null;
        onChange(timeToSet);
        // Update internal state only in uncontrolled mode
        // In controlled mode, the parent should update the value prop
        setSelectedTime((prevTime) => {
            if (!isControlled) {
                return timeToSet;
            }
            return prevTime;
        });
    };
    const handleClickOutside = useCallback((event) => {
        var _a, _b;
        const target = event.target;
        const isClickInsideTimePicker = target.closest(".ant-picker-panel-container");
        const isClickOnTimePickerInput = (_a = document
            .querySelector(`.${uniqueKey}`)) === null || _a === void 0 ? void 0 : _a.contains(target);
        const isClickOnCustomTrigger = (_b = document
            .querySelector(`.${uniqueKey}-custom-trigger`)) === null || _b === void 0 ? void 0 : _b.contains(target);
        if (isClickOnCustomTrigger) {
            isCustomTriggerClicked.current = true;
            return;
        }
        isCustomTriggerClicked.current = false;
        setOpen((prev) => {
            if (!isClickInsideTimePicker && !isClickOnTimePickerInput)
                return false;
            return prev;
        });
        setIsFocused((prev) => {
            if (!isClickInsideTimePicker && !isClickOnTimePickerInput)
                return false;
            return prev;
        });
    }, [uniqueKey]);
    useEffect(() => {
        if (!open || disabled)
            return;
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [handleClickOutside, open, disabled]);
    const onOpenChange = (open) => {
        setOpen(() => {
            if (isValidElement(children) && isCustomTriggerClicked.current)
                return !open;
            return open;
        });
    };
    const handleOnBlur = () => {
        setIsFocused(false);
        setOpen(false);
    };
    const handleTimeRangeOnChange = (values) => {
        setRange(() => {
            if (!values) {
                return { start: null, end: null };
            }
            return { start: values[0], end: values[1] };
        });
        // Handle clearing or setting values
        if (!values) {
            // When clearing, call both callbacks with null
            onStartTimeChange && onStartTimeChange(null);
            onEndTimeChange && onEndTimeChange(null);
        }
        else {
            // When setting values, call callbacks with the respective values
            onStartTimeChange && onStartTimeChange(values[0]);
            onEndTimeChange && onEndTimeChange(values[1]);
        }
    };
    const wrapperClasses = cx("relative w-full", {
        "flex flex-col": children,
        "border-b-1 border-semantic-error": hasError && variant === "inline" && !children,
    });
    const outlinedVariantClasses = cx(`border-1 bg-surface-primary-enabled border-secondary hover:border-hover`);
    const inlineVariantClasses = cx("border-none date-picker-input-v2-inline", "hover:!bg-surface-primary-hover");
    const timePickerContainerStyles = useMemo(() => {
        if (children) {
            return cx("h-0 w-0 overflow-hidden border-0");
        }
        return cx("w-full rounded-1.5 h-[36px] px-2.5 py-2 time-picker-input-v3", children && { ["hidden"]: disabled }, variant === "outlined" ? outlinedVariantClasses : inlineVariantClasses, isFocused && !hasError
            ? "!border-active"
            : "border-secondary hover:border-hover");
    }, [
        children,
        disabled,
        variant,
        outlinedVariantClasses,
        inlineVariantClasses,
        isFocused,
        hasError,
    ]);
    const timeRangePickerContainerStyles = cx("w-full rounded-1.5 h-[36px] px-2.5 py-2 time-picker-input-v3 time-picker-range-trigger-v3", variant === "outlined" ? outlinedVariantClasses : inlineVariantClasses, isFocused && !hasError
        ? "!border-active"
        : "border-secondary hover:border-hover", {
        "prefix-icon-visible": showIcon,
    }, isClearable && "has-clear-icon");
    const labelClasses = cx({
        "w-full max-w-50": variant === "inline",
    });
    const prefixIconClasses = cx(isFocused ? "icon-active" : "icon-secondary", disabled && "!icon-disabled");
    const timePickerWrapperClasses = cx("flex gap-1.5", variant === "outlined" ? "flex-col" : "items-center");
    const hasTimePickerValue = picker === "time" && !!selectedTime;
    const hasRangePickerValue = picker === "range" && (range.start || range.end);
    const hasAnyValue = hasTimePickerValue || hasRangePickerValue;
    const shouldOffsetForClearIcon = isClearable && hasAnyValue;
    const errorStyles = {
        position: "absolute",
        top: "8px",
        right: shouldOffsetForClearIcon ? "34px" : "8px",
    };
    const childrenContainerClasses = cx("w-max", disabled && "pointer-events-none");
    const renderCustomTrigger = () => {
        const shouldDisplayCustomTrigger = isValidElement(children);
        if (!shouldDisplayCustomTrigger)
            return null;
        const _children = children;
        const triggerClasses = cx(_children.props.className, `${uniqueKey}-custom-trigger`);
        const clonedChild = cloneElement(_children, {
            className: triggerClasses,
            "aria-label": `${ariaLabel !== null && ariaLabel !== void 0 ? ariaLabel : label}, toggle time picker`,
            "aria-labelledby": ariaLabelledby,
            "aria-describedby": ariaDescribedBy,
            "aria-expanded": open,
            "aria-haspopup": "dialog",
        });
        return (React.createElement("span", { role: "none", className: childrenContainerClasses, onClick: () => setOpen((prev) => !prev) }, clonedChild));
    };
    const { RangePicker } = AntTimePicker;
    // Determine the value to display in the time picker
    const getTimePickerValue = () => {
        if (isControlled) {
            return (value === null || value === void 0 ? void 0 : value.isValid()) ? value : null;
        }
        else {
            return (selectedTime === null || selectedTime === void 0 ? void 0 : selectedTime.isValid()) ? selectedTime : null;
        }
    };
    const getAriaDescribedBy = () => {
        if (hasError) {
            return ariaDescribedBy !== null && ariaDescribedBy !== void 0 ? ariaDescribedBy : subText;
        }
        return timePickerDescriptionId;
    };
    const RenderTimeRangePicker = (React.createElement(RangePicker, { ref: combinedRef, format: format, "aria-label": ariaLabel !== null && ariaLabel !== void 0 ? ariaLabel : label, "aria-required": ariaRequired, "aria-labelledby": ariaLabelledby, "aria-describedby": getAriaDescribedBy(), onBlur: handleOnBlur, onFocus: () => setIsFocused(true), onChange: handleTimeRangeOnChange, getPopupContainer: getPopupContainer, suffixIcon: showIcon ? React.createElement(ClockOutlined, { className: prefixIconClasses }) : undefined, className: timeRangePickerContainerStyles, popupClassName: "time-range-picker-v3-menu", allowClear: isClearable, clearIcon: closeIcon, placeholder: ["00:00 AM", "00:00 AM"], separator: React.createElement(RightArrowOutlined, { size: "xxx-small", className: "icon-secondary" }), disabled: [disabled, disabled], status: hasError && !disabled ? "error" : undefined, value: [range.start, range.end], placement: placement, "aria-invalid": hasError, "data-test-id": getTestId({
            testId,
            appendText: `${picker}-picker`,
        }) }));
    const RenderTimePicker = (React.createElement(AntTimePicker, { ref: combinedRef, "aria-label": ariaLabel !== null && ariaLabel !== void 0 ? ariaLabel : label, "aria-required": ariaRequired, "aria-labelledby": ariaLabelledby, "aria-describedby": getAriaDescribedBy(), open: open, onOpenChange: onOpenChange, className: timePickerContainerStyles, getPopupContainer: getPopupContainer, 
        // In controlled mode, use the external value
        // In uncontrolled mode, use our internal state
        value: getTimePickerValue(), placeholder: "00:00 AM", onFocus: () => setIsFocused(true), onBlur: handleOnBlur, onChange: handleChange, onSelect: handleSelect, format: format, allowClear: isClearable, clearIcon: closeIcon, disabled: disabled, status: hasError && !disabled ? "error" : undefined, showNow: false, suffixIcon: showIcon ? React.createElement(ClockOutlined, { className: prefixIconClasses }) : undefined, placement: placement, "aria-invalid": hasError, popupClassName: "time-picker-v3-menu", "data-test-id": getTestId({
            testId,
            appendText: `${picker}-picker`,
        }) }));
    return (React.createElement(React.Fragment, null,
        React.createElement("span", { "aria-hidden": true, id: timePickerDescriptionId, className: "sr-only" }, "Enter time in format Hour : Minute AM/PM"),
        React.createElement("div", { "data-ds-version": "2.0", className: timePickerWrapperClasses },
            label && (React.createElement("div", { className: labelClasses },
                React.createElement(Label, { label: label, subText: subText, titleSuffix: titleSuffix, prefix: labelPrefix, suffix: labelSuffix }))),
            React.createElement("div", { className: wrapperClasses },
                renderCustomTrigger(),
                picker === "range" ? RenderTimeRangePicker : RenderTimePicker,
                hasError && !disabled && !children && (React.createElement(WarningTriangleFilled, { variant: "critical", style: errorStyles }))))));
});
TimePickerV3.displayName = "TimePicker";
//# sourceMappingURL=TimePicker.js.map
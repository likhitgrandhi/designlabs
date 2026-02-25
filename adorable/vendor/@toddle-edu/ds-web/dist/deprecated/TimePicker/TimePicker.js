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
import React, { useState, useEffect, useMemo } from "react";
import { Dropdown, DropdownMenu } from "../Dropdown";
import { TextInput } from "../TextInput";
import moment from "moment";
import { ClockOutlined, CloseCircleFilled } from "@toddle-edu/ds-icons";
import { getTestId, noop } from "../../Utils/commonHelpers";
import useDebounceCallback from "../../hooks/useDebounceCallback";
import { useDSContext } from "../../Utils/DSContext";
import { TimePickerV2 } from "../TimePickerV2";
import { TimePickerV3 } from "../../components/TimePicker";
import _ from "lodash";
const format = "h:mm A";
const getOptionsForStart = (minTime, maxTime) => {
    var _a, _b, _c;
    let options = [];
    if (minTime && maxTime && ((_a = moment(maxTime)) === null || _a === void 0 ? void 0 : _a.isBefore(moment(minTime)))) {
        return [];
    }
    const start = (_b = (minTime && moment(minTime))) !== null && _b !== void 0 ? _b : moment().startOf("day");
    let current = start;
    const endTime = (_c = (maxTime && moment(maxTime))) !== null && _c !== void 0 ? _c : moment(start).endOf("day");
    while (moment(current).isSameOrBefore(endTime)) {
        options.push({
            key: moment(current).format(format),
            label: moment(current).format(format),
        });
        current = current.add(15, "minutes");
    }
    return options;
};
const getOptionsForEnd = (start, minutesStep, minTime, maxTime) => {
    let options = [];
    if (!start)
        return options;
    const nearestValue = moment(start).add(15, "minutes");
    let current = minTime && minTime.isBefore(nearestValue)
        ? moment(nearestValue)
        : (minTime && moment(minTime)) || moment(nearestValue);
    const endTime = maxTime !== null && maxTime !== void 0 ? maxTime : moment(start, format).endOf("day");
    while (moment(current).isSameOrBefore(endTime)) {
        let diffString = getDiffString(start, current);
        options.push({
            key: moment(current).format(format),
            label: `${moment(current).format(format)} (${diffString})`,
        });
        if (minutesStep)
            current = moment(current).add(minutesStep, "minutes");
        else
            current =
                current.diff(start, "minutes") < 60
                    ? moment(current).add(15, "minutes")
                    : moment(current).add(30, "minutes");
    }
    // if current time is 12 AM then push 11:59 PM as last option
    if (endTime.format(format) ===
        moment(current).subtract(1, "second").format(format)) {
        options.push({
            key: moment(endTime).format(format),
            label: `${moment(endTime).format(format)} (${getDiffString(start, endTime)})`,
        });
    }
    return options;
};
const getDiffString = (start, current) => {
    let diff = moment(current).diff(start, "minutes");
    if (diff == 0) {
        diff = moment(current).diff(start, "minutes");
    }
    let diffString = `${diff} mins`;
    if (diff >= 60) {
        diff = +(diff / 60).toFixed(2);
        diffString = diff == 1 ? `${diff} hr` : `${diff} hrs`;
    }
    return diffString;
};
const scrollToOption = (value, startTime) => {
    let roundTo = 15;
    const remainder = roundTo - (moment(value, format).minute() % roundTo);
    let nearestValue = value;
    nearestValue =
        remainder == roundTo
            ? nearestValue
            : moment(moment(value, format)).add(remainder, "minutes").format(format);
    const id = "[data-test-id='dropdownMenu-" + nearestValue + "']";
    let elementWithId = document.querySelector(id);
    if (!elementWithId) {
        nearestValue = moment(nearestValue, format)
            .add(15, "minutes")
            .format(format);
        const id = "[data-test-id='dropdownMenu-" + nearestValue + "']";
        elementWithId = document.querySelector(id);
    }
    elementWithId === null || elementWithId === void 0 ? void 0 : elementWithId.scrollIntoView();
};
const TimePicker = ({ size = "medium", label, value, startTime, onChange = noop, disabled, showIcon = true, children, getPopupContainer, isClearable = false, minutesStep, hasError = false, maxTime, minTime, testId, 
// Accessibility props
"aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, "aria-describedby": ariaDescribedBy, "aria-required": ariaRequired, }) => {
    var _a;
    if (maxTime) {
        maxTime.set({
            year: moment().year(),
            month: moment().month(),
            date: moment().date(),
        });
    }
    if (minTime) {
        minTime.set({
            year: moment().year(),
            month: moment().month(),
            date: moment().date(),
        });
    }
    const options = startTime
        ? getOptionsForEnd(startTime ? startTime : undefined, minutesStep, minTime, maxTime)
        : getOptionsForStart(minTime, maxTime);
    const [currentValue, setCurrentValue] = useState((_a = value === null || value === void 0 ? void 0 : value.format(format)) !== null && _a !== void 0 ? _a : "");
    const [visible, setVisible] = useState(false);
    const [error, setError] = useState("");
    const delayedOnChange = useDebounceCallback(onChange, 500);
    const [focusOverlay, setFocusOverlay] = useState(false);
    const optionClick = (option) => {
        if (!hasError)
            setError("");
        setCurrentValue(option);
        onChange(moment(option, format));
    };
    const customTextId = useMemo(() => _.uniqueId("date-picker-custom-text"), []);
    /*
    useEffect(() => {
      // scrollToOption(currentValue, startTime);
      onChange ? onChange(moment(currentValue, format)) : null;
    }, [currentValue, visible]);
    */
    useEffect(() => {
        if (moment(currentValue, format).isBefore(moment(startTime === null || startTime === void 0 ? void 0 : startTime.format(format), format))) {
            setCurrentValue("");
        }
    }, [startTime]);
    /**
     * Upadating the value of currentValue when the value prop changes
     */
    useEffect(() => {
        var _a;
        setCurrentValue((_a = value === null || value === void 0 ? void 0 : value.format(format)) !== null && _a !== void 0 ? _a : "");
    }, [value]);
    const overlay = (React.createElement(DropdownMenu, { showSelection: true, selectionType: "tick", value: currentValue, options: options, shouldStopPropagation: true, onClick: (e) => {
            optionClick(e.key);
        }, focusOverlay: focusOverlay, testId: getTestId({ testId, appendText: "time-picker" }) }));
    useEffect(() => {
        setError(hasError ? "Invalid time" : "");
    }, [hasError]);
    const isValid = (date, start) => {
        if (maxTime && moment(date, format).isAfter(maxTime, "minute"))
            return false;
        if (minTime && moment(date, format).isBefore(minTime, "minute"))
            return false;
        if (!date)
            return true;
        if (!start)
            return moment(date, format, true).isValid();
        return (moment(date, format, true) && moment(date, format, true).isAfter(start));
    };
    const onChangeHandler = (currentTime) => {
        setCurrentValue(currentTime);
        setVisible(true);
        if (!hasError)
            setError("");
        // if (!isValid(currentTime, startTime)) {
        // setError("Invalid time");
        // } else {
        // delayedOnChange(
        //   currentTime !== "" ? moment(currentTime, format) : undefined
        // );
        // }
    };
    const onTimeSubmit = () => {
        // Remove all spaces from the input
        const cleanedInput = currentValue.replace(/\s+/g, "");
        if (cleanedInput.length === 0) {
            setCurrentValue("");
            onChange(undefined);
            return;
        }
        // h:mmA format is used to consume the functionality of isValid function
        const parsedTime = moment(cleanedInput, "h:mmA", true); // true for strict parsing
        // Format the parsed time as format = "h:mm A"
        const formattedTime = parsedTime.format(format);
        const updatedValue = (() => {
            if (isValid(formattedTime, startTime))
                return formattedTime;
            if (!!value && moment(value).isValid())
                return value.format(format);
            return "";
        })();
        setCurrentValue(updatedValue);
        if (isValid(formattedTime, startTime)) {
            onChange(moment(formattedTime, format));
        }
    };
    const clearTimeInput = (e) => {
        e.stopPropagation();
        setCurrentValue("");
        onChange(undefined);
        if (!hasError)
            setError("");
        setVisible(false);
    };
    const getAriaDescribedBy = () => {
        if (hasError) {
            return ariaDescribedBy;
        }
        return customTextId;
    };
    return (React.createElement(React.Fragment, null,
        React.createElement("span", { "aria-hidden": true, id: customTextId, className: "sr-only" }, "Enter time in format Hour : Minute AM/PM"),
        React.createElement("div", { role: "none", "data-ds-version": "1.0", className: "flex flex-col", onClick: (e) => e.stopPropagation(), onKeyDown: (e) => {
                if (e.key === "Tab") {
                    e.stopPropagation();
                    // On Tab press, shift focus from TextInput to dropdownOverlay
                    if (!focusOverlay && visible) {
                        setFocusOverlay(true);
                    }
                    // If the overlay is focused and Tab is pressed, close the overlay
                    if (visible && focusOverlay) {
                        setVisible(false);
                    }
                }
            } },
            label && (React.createElement("span", { className: "text-label-2 pb-2 line-height-24" }, label)),
            React.createElement(Dropdown, { overlay: overlay, onVisibleChange: (visible) => {
                    setVisible(visible);
                    setFocusOverlay(false);
                }, visible: visible, disabled: disabled, getPopupContainer: getPopupContainer }, children ? (React.cloneElement(children, {
                "aria-label": `${ariaLabel !== null && ariaLabel !== void 0 ? ariaLabel : label}, toggle time picker`,
                "aria-labelledby": ariaLabelledby,
                "aria-describedby": ariaDescribedBy,
            })) : (React.createElement("div", { className: "w-full" },
                React.createElement(TextInput, { "aria-label": ariaLabel !== null && ariaLabel !== void 0 ? ariaLabel : label, "aria-required": ariaRequired, "aria-labelledby": ariaLabelledby, "aria-describedby": getAriaDescribedBy(), "aria-invalid": !!error, leadingIcon: showIcon ? React.createElement(ClockOutlined, null) : undefined, placeholder: "00:00 AM", inputSize: 10, disabled: disabled, size: size, error: error, value: currentValue, trailingIcon: isClearable && !disabled && currentValue ? (React.createElement(CloseCircleFilled, { size: "xxx-small", variant: "subtle", onClick: clearTimeInput })) : undefined, onBlur: () => {
                        onTimeSubmit();
                    }, onChange: (e) => onChangeHandler(e.target.value), onKeyUp: (e) => {
                        if (e.key === " ") {
                            // Prevent the default space behavior (toggling of dropdown)
                            e.preventDefault();
                        }
                        else if (e.key === "Enter") {
                            onTimeSubmit();
                            // if time is valid and user hit enter then dropdown toggles
                            if (currentValue) {
                                setVisible((visible) => isValid(currentValue, startTime) ? !visible : visible);
                            }
                        }
                    }, testId: getTestId({ testId, appendText: "time-picker" }) })))))));
};
const TimePickerSelector = (props) => {
    var _a;
    const { dsVersion, useNewV3 } = props, rest = __rest(props, ["dsVersion", "useNewV3"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    if (finalDsVersion === "2.0") {
        if (useNewV3) {
            return React.createElement(TimePickerV3, Object.assign({}, rest));
        }
        return React.createElement(TimePickerV2, Object.assign({}, rest));
    }
    return React.createElement(TimePicker, Object.assign({}, rest));
};
export { TimePickerSelector as TimePicker };
//# sourceMappingURL=TimePicker.js.map
import React, { useEffect, useState, useMemo, isValidElement, cloneElement, useImperativeHandle, forwardRef, useRef, useCallback, } from "react";
import cx from "classnames";
import _ from "lodash";
import { uniqueId } from "lodash";
import { getFormat, getStart, getEnd, dateLongDateFormat, removeHoverStyles, PrevIcon, NextIcon, handleHover, TIME_PICKER_FORMATS, compareTime, } from "./Utils";
import { DatePicker as DATEPICKER } from "antd";
import { Tooltip } from "../Tooltip";
import { CalendarScheduleOutlined, CalendarOutlined, CalendarScheduleYearOutlined, CalendarScheduleWeekOutlined, } from "@toddle-edu/ds-icons";
import moment from "moment";
import locale from "antd/es/date-picker/locale/en_US";
import { TimePicker } from "../TimePicker";
import { useTranslation } from "../../Utils/DSContext";
import { getTestId, inputWrapperSizeStyleMap, inputWrapperSpacing, } from "../../Utils/commonHelpers";
import { Label } from "../../components/Label";
import composeRefs from "@seznam/compose-react-refs";
const getFormattedMomentTime = (timeObject) => {
    if (timeObject === null || timeObject === void 0 ? void 0 : timeObject.isValid())
        return timeObject.clone().startOf("day").add({
            hours: timeObject.hours(),
            minutes: timeObject.minutes(),
            seconds: timeObject.seconds(),
            milliseconds: timeObject.milliseconds(),
        });
};
const datePickerInputPlaceholderTextClassMap = {
    small: "date-picker-input-v2-small",
    medium: "date-picker-input-v2-medium",
    large: "date-picker-input-v2-large",
};
export const iconSizeMap = {
    small: "xxx-small",
    medium: "xx-small",
    large: "x-small",
};
const createIcon = (IconComponent, size, variant, value, open, isFocused) => {
    const iconStateClasses = value || open || isFocused
        ? "icon-active"
        : "icon-secondary group-hover:!icon-hover";
    return (React.createElement(IconComponent, { className: iconStateClasses, size: variant === "outlined" ? iconSizeMap[size] : "xx-small" }));
};
// Factory function to create the prefixIconMapping based on the props
const getPrefixIconMapping = (size, variant, value, open, isFocused) => ({
    date: createIcon(CalendarScheduleOutlined, size, variant, value, open, isFocused),
    month: createIcon(CalendarOutlined, size, variant, value, open, isFocused),
    year: createIcon(CalendarScheduleYearOutlined, size, variant, value, open, isFocused),
    week: createIcon(CalendarScheduleWeekOutlined, size, variant, value, open, isFocused),
});
export const DatePickerV2 = forwardRef(({ picker = "date", format, value: dateTimeValue = null, label, placeholder, variant = "outlined", size = "medium", isClearable = false, disabled = false, disabledDays = [], minDate = null, maxDate = null, startDate, hasError = false, onChange, children, inputReadOnly = false, showDay = false, showTimePicker = false, lang, testId, initialTime, minTime, maxTime, timePickerLabel = "Set time (optional)", customDefaultString = "", allowYearSelection = true, timeValue, onTimeChange = null, showIcon = true, getPopupContainer, 
// Accessibility props
"aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, "aria-describedby": ariaDescribedBy, "aria-required": ariaRequired, }, ref) => {
    const t = useTranslation(lang);
    const value = useMemo(() => (dateTimeValue ? dateTimeValue === null || dateTimeValue === void 0 ? void 0 : dateTimeValue.clone() : null), [dateTimeValue]);
    const getDefaultTime = () => {
        if (value && value.isValid()) {
            return getFormattedMomentTime(value);
        }
        const isInitialTimeValid = initialTime && initialTime.isValid();
        if (isInitialTimeValid) {
            let adjustedTime = initialTime;
            const isInitialTimeLessThanMinTime = minTime && minTime.isValid() && (initialTime === null || initialTime === void 0 ? void 0 : initialTime.isBefore(minTime));
            const isInitialTimeMoreThanMaxTime = maxTime && maxTime.isValid() && (initialTime === null || initialTime === void 0 ? void 0 : initialTime.isAfter(maxTime));
            if (isInitialTimeLessThanMinTime)
                adjustedTime = minTime;
            else if (isInitialTimeMoreThanMaxTime)
                adjustedTime = maxTime;
            return getFormattedMomentTime(adjustedTime);
        }
        return undefined;
    };
    // Create an array of combined date-time format strings by appending time format options to the date format
    // These formats are used for parsing user input when both date and time are entered
    const dateTimeFormatOptions = useMemo(() => {
        return TIME_PICKER_FORMATS.map((timeFormatSuffix) => `${format}${timeFormatSuffix}`);
    }, [format]);
    const renderPlaceHolder = () => {
        if ((customDefaultString === null || customDefaultString === void 0 ? void 0 : customDefaultString.length) !== 0)
            return customDefaultString;
        if ((placeholder === null || placeholder === void 0 ? void 0 : placeholder.length) !== 0)
            return placeholder;
        return `${t("select")} ${t(picker)}`;
    };
    format = getFormat(picker, format);
    const [panelChangeHelper, setPanelChangeHelper] = useState(true);
    const [currentMode, setCurrentMode] = useState(["date", "date"]);
    const [fromPanel, setFromPanel] = useState("");
    const [open, setOpen] = useState(false);
    const uniqueKey = useMemo(() => uniqueId("datepicker-"), []);
    const [toolTipVisible, setToolTipVisible] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [currentTime, setCurrentTime] = useState(getDefaultTime());
    const [footerVisibility, setFooterVisibility] = useState(true);
    const datePickerRef = useRef(null);
    const combinedRef = composeRefs(ref, datePickerRef);
    const isCustomTriggerClicked = useRef(false);
    const customTextId = useMemo(() => _.uniqueId("date-picker-custom-text"), []);
    useImperativeHandle(ref, () => ({
        focus() {
            setOpen((prev) => {
                if (!datePickerRef.current)
                    return prev;
                datePickerRef.current.focus();
                return true;
            });
        },
        blur() {
            if (!datePickerRef.current)
                return;
            datePickerRef.current.blur();
        },
    }));
    locale.lang.monthFormat = "MMMM";
    //setting default end date to next monday/last enabled date in range picker
    const defaultEnd = value
        ? value.isSameOrAfter(startDate)
            ? value
            : null
        : maxDate
            ? maxDate > moment(startDate).day(1 + 7)
                ? moment(startDate).day(1 + 7)
                : maxDate
            : moment(startDate).day(1 + 7);
    const [currentDate, setCurrentDate] = useState(value);
    const [range, setRange] = useState({ start: startDate, end: defaultEnd });
    const [currentTooltipData, setCurrentTooltipData] = useState("");
    useEffect(() => {
        setCurrentDate((prev) => {
            if (!onTimeChange)
                return prev;
            return value;
        });
    }, [value, onTimeChange]);
    useEffect(() => {
        setCurrentTime((prev) => {
            if (!onTimeChange)
                return prev;
            return timeValue;
        });
    }, [timeValue, onTimeChange]);
    useEffect(() => {
        if (!currentDate) {
            setCurrentTooltipData("");
        }
    }, [currentDate]);
    useEffect(() => {
        var _a;
        const firstPanel = document.querySelector(".ant-picker-range-wrapper .ant-picker-panel:nth-child(1)");
        const secondPanel = document.querySelector(".ant-picker-range-wrapper .ant-picker-panel:nth-child(2)");
        if (open) {
            if (_.some(["month", "year"], (picker) => _.includes(currentMode, picker))) {
                // if current picker is month or year, set the first panel visible
                firstPanel === null || firstPanel === void 0 ? void 0 : firstPanel.setAttribute("style", "display:inline-flex");
                secondPanel === null || secondPanel === void 0 ? void 0 : secondPanel.setAttribute("style", "display:none");
            }
            else if (_.isEqual(currentMode, ["date", "date"])) {
                // if current picker is date...
                if (fromPanel === "month" ||
                    (range && (!range.end || ((_a = range.start) === null || _a === void 0 ? void 0 : _a.isSame(range.end, "month"))))) {
                    // and we navigated to date picker from month picker or if start and end dates are the same month, show first panel
                    firstPanel === null || firstPanel === void 0 ? void 0 : firstPanel.setAttribute("style", "display:inline-flex");
                    secondPanel === null || secondPanel === void 0 ? void 0 : secondPanel.setAttribute("style", "display:none");
                }
                else {
                    firstPanel === null || firstPanel === void 0 ? void 0 : firstPanel.setAttribute("style", "display:none");
                    secondPanel === null || secondPanel === void 0 ? void 0 : secondPanel.setAttribute("style", "display:inline-flex");
                }
            }
        }
        else {
            setFromPanel("");
        }
        removeHoverStyles();
    }, [panelChangeHelper, open, currentMode]);
    useEffect(() => {
        setRange({
            start: startDate,
            end: defaultEnd,
        });
    }, [startDate]);
    //hoverevent listener
    document.addEventListener("mouseover", handleHover);
    //function that returns the selected week in custom format eg: 24 May - 28 May 2022
    const customWeekStartEndFormat = (value) => {
        const weekFormatStart = "D MMM";
        const weekFormatEnd = "D MMM YYYY";
        const start = getStart(value, minDate);
        const end = getEnd(value, maxDate);
        return `${start.format(weekFormatStart)} - ${end.format(weekFormatEnd)}`;
    };
    const onPanelChange = (value, mode) => {
        var _a;
        if (currentMode[1] === "month" && mode[1] === "date") {
            setFromPanel("month");
        }
        setCurrentMode(mode);
        if ((!Array.isArray(mode) && (mode === "month" || mode === "year")) ||
            (Array.isArray(mode) && (mode[1] === "month" || mode[1] === "year")))
            setFooterVisibility(false);
        else
            setFooterVisibility(showTimePicker);
        setPanelChangeHelper(!panelChangeHelper);
        (_a = datePickerRef.current) === null || _a === void 0 ? void 0 : _a.focus();
        setOpen(true);
    };
    // this function runs when the calendar is closed, hence open is false always,
    // so in custom trigger setOpen made open = false, and the click on trigger makes it open = true,
    // thus instant closing and opening was seen, to handle this if(isValidElement(children)) return !open; is used.
    const onOpenChange = (open) => {
        setOpen(() => {
            if (showTimePicker)
                return true;
            if (isValidElement(children) && isCustomTriggerClicked.current)
                return !open;
            return open;
        });
    };
    //function that runs when date is selected for date/week/month/year picker
    const onDateChange = (value, dateString) => {
        var _a;
        let currentTimeValue = currentTime;
        if (!value && showTimePicker) {
            if (initialTime === null || initialTime === void 0 ? void 0 : initialTime.isValid())
                currentTimeValue = getFormattedMomentTime(initialTime);
            else
                currentTimeValue = undefined;
        }
        setCurrentTime(currentTimeValue);
        if (currentTime && value) {
            value = (_a = moment(value)) === null || _a === void 0 ? void 0 : _a.set({
                hour: currentTime === null || currentTime === void 0 ? void 0 : currentTime.hour(),
                minute: currentTime === null || currentTime === void 0 ? void 0 : currentTime.minute(),
                second: currentTime === null || currentTime === void 0 ? void 0 : currentTime.second(),
                millisecond: currentTime === null || currentTime === void 0 ? void 0 : currentTime.millisecond(),
            });
        }
        if (!_.isFunction(onChange))
            return;
        if (picker === "week") {
            onChange(getStart(value, minDate), getEnd(value, maxDate), {
                changeType: picker,
            });
            return;
        }
        onChange(value, null, { changeType: picker }), setCurrentDate(value);
    };
    //function that runs when date is selected for range picker
    const onDateRangeChange = (dates, dateStrings) => {
        if (currentTime && dates) {
            dates[1] = moment(dates[1]).set({
                hour: currentTime === null || currentTime === void 0 ? void 0 : currentTime.hour(),
                minute: currentTime === null || currentTime === void 0 ? void 0 : currentTime.minute(),
                second: currentTime === null || currentTime === void 0 ? void 0 : currentTime.second(),
                millisecond: currentTime === null || currentTime === void 0 ? void 0 : currentTime.millisecond(),
            });
        }
        dates &&
            setRange({ start: dates[0] || startDate, end: dates[1] || defaultEnd });
        onChange && dates ? (onChange(dates[1]), setCurrentDate(dates[1])) : null;
    };
    const { RangePicker } = DATEPICKER;
    const getRangePlaceHolderText = () => {
        let placeholderArray = undefined;
        let placeholderValue = (placeholder === null || placeholder === void 0 ? void 0 : placeholder.length)
            ? placeholder
            : format
                ? dateLongDateFormat.has(format)
                    ? dateLongDateFormat.get(format)
                    : format
                : format;
        placeholderValue
            ? (placeholderArray = ["", placeholderValue])
            : undefined;
        return placeholderArray;
    };
    const disableDate = (current) => {
        let shouldDisable = false;
        // if disabledDays is a valid array and contains the current day then disable the current day
        if ((disabledDays === null || disabledDays === void 0 ? void 0 : disabledDays.length) &&
            disabledDays.includes(moment(current).day())) {
            return true;
        }
        if (minDate)
            shouldDisable =
                current &&
                    current.startOf("d") < moment(minDate, format).startOf("d");
        if (maxDate)
            shouldDisable =
                shouldDisable ||
                    (current &&
                        current.startOf("d") > moment(maxDate, format).startOf("d"));
        return shouldDisable;
    };
    const prefixIconMapping = useMemo(() => getPrefixIconMapping(size, variant, value, open, isFocused), [size, variant, value, open, isFocused]);
    const inputSizeAndSpacingClasses = cx(datePickerInputPlaceholderTextClassMap[size], inputWrapperSizeStyleMap[size]);
    const allowYearSelectionClasss = cx(!allowYearSelection && "disable-year-selection");
    const outlinedVariantClasses = cx(`border-1  bg-surface-primary-enabled`, inputSizeAndSpacingClasses, isFocused ? "!border-active" : "border-secondary hover:border-hover");
    const inlineVariantClasses = cx("border-none date-picker-input-v2-inline", "hover:!bg-surface-primary-hover", isFocused && "!bg-surface-primary-active");
    const styles = children && startDate == undefined
        ? cx("h-0 w-0 overflow-hidden border-0", {
            ["hidden"]: disabled,
        })
        : cx("group w-full rounded-1.5 date-picker-input-v2", !!customDefaultString ? "custom-placeholder" : null, variant === "outlined" && outlinedVariantClasses, inputWrapperSizeStyleMap[size], variant === "inline" && inlineVariantClasses, disabled && (value || startDate) && "has-disabled-value", disabled && !(value || startDate) && "date-picker-input-disabled");
    const childrenContainerClasses = cx("w-max", disabled && "pointer-events-none", label && "mt-1.5");
    const handleTimeInput = useCallback((e) => {
        const { value } = e.target;
        const parsedTime = value
            ? moment(value, dateTimeFormatOptions, true)
            : undefined;
        setCurrentTime((prevCurrentTime) => {
            if (!(parsedTime === null || parsedTime === void 0 ? void 0 : parsedTime.isValid())) {
                return prevCurrentTime;
            }
            const isTimeLessThanMinTime = (minTime === null || minTime === void 0 ? void 0 : minTime.isValid()) &&
                compareTime(parsedTime, minTime, (a, b) => a < b);
            const isTimeMoreThanMaxTime = (maxTime === null || maxTime === void 0 ? void 0 : maxTime.isValid()) &&
                compareTime(parsedTime, maxTime, (a, b) => a > b);
            if (isTimeLessThanMinTime || isTimeMoreThanMaxTime) {
                return currentTime;
            }
            if (onChange)
                onChange(parsedTime, null, { changeType: "time" });
            return getFormattedMomentTime(parsedTime);
        });
    }, [dateTimeFormatOptions, minTime, maxTime, currentTime, onChange]);
    // to handle time input when show time picker is true in date picker
    useEffect(() => {
        if (!showTimePicker || !open || !datePickerRef.current)
            return;
        document.addEventListener("input", handleTimeInput);
        return () => {
            document.removeEventListener("input", handleTimeInput);
        };
    }, [uniqueKey, handleTimeInput, showTimePicker, open]);
    function checkTooltipVisibility() {
        const content = document.querySelector(`.${uniqueKey} input:not([disabled])`);
        const contentRect = content === null || content === void 0 ? void 0 : content.getBoundingClientRect();
        const clientWidth = Math.ceil(contentRect === null || contentRect === void 0 ? void 0 : contentRect.width);
        if (content)
            setCurrentTooltipData(content.value);
        if (content && content.scrollWidth > clientWidth)
            return true;
        else
            return false;
    }
    const formatDateWithRelativeDay = (value) => {
        const today = moment();
        const tomorrow = moment().add(1, "day");
        const targetDate = moment(value);
        let dateTimeFormat = format;
        if (currentTime) {
            targetDate.set({
                hour: currentTime === null || currentTime === void 0 ? void 0 : currentTime.hour(),
                minute: currentTime === null || currentTime === void 0 ? void 0 : currentTime.minute(),
                second: currentTime === null || currentTime === void 0 ? void 0 : currentTime.second(),
                millisecond: currentTime === null || currentTime === void 0 ? void 0 : currentTime.millisecond(),
            });
            dateTimeFormat += showTimePicker && currentTime ? ", h:mm A" : "";
        }
        if (targetDate.isSame(today, "day")) {
            return `${targetDate.format(dateTimeFormat)} ${showDay ? " (Today)" : ""}`;
        }
        else if (targetDate.isSame(tomorrow, "day")) {
            return `${targetDate.format(dateTimeFormat)} ${showDay ? " (Tomorrow)" : ""}`;
        }
        else {
            return `${targetDate.format(dateTimeFormat + ` ${showDay ? " (ddd)" : ""}`)}`;
        }
    };
    const handleClickOutside = useCallback((event) => {
        var _a, _b;
        const target = event.target;
        const isClickInsideDatePicker = target.closest(".ant-picker-panel-container");
        // Check if the click is on the date picker input
        const isClickOnDatePickerInput = (_a = document
            .querySelector(`.${uniqueKey}`)) === null || _a === void 0 ? void 0 : _a.contains(target);
        const isClickOnCustomTrigger = (_b = document
            .querySelector(`.${uniqueKey}-custom-trigger`)) === null || _b === void 0 ? void 0 : _b.contains(target);
        if (isClickOnCustomTrigger) {
            isCustomTriggerClicked.current = true;
            return;
        }
        isCustomTriggerClicked.current = false;
        setOpen((prev) => {
            if (!isClickInsideDatePicker && !isClickOnDatePickerInput) {
                return false;
            }
            return prev;
        });
        setIsFocused((prev) => {
            if (!isClickInsideDatePicker && !isClickOnDatePickerInput)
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
    }, [handleClickOutside, open, showTimePicker, disabled]);
    const handleOnBlur = (e) => {
        const timePickerInputTrigger = e.relatedTarget;
        setOpen((prev) => {
            if (!timePickerInputTrigger)
                return false;
            return prev;
        });
        setIsFocused((prev) => {
            if (!timePickerInputTrigger)
                return false;
            return prev;
        });
        const isClickedInsideCalendar = timePickerInputTrigger === null || timePickerInputTrigger === void 0 ? void 0 : timePickerInputTrigger.closest(".ant-picker-panel-container");
        if (isClickedInsideCalendar)
            return;
        setOpen(false);
        setIsFocused(false);
    };
    const handleTimeChange = (value) => {
        var _a, _b, _c, _d, _e;
        if (onTimeChange) {
            onTimeChange(value);
            return;
        }
        setCurrentTime(value);
        const newDateTime = (_a = moment(currentDate)) === null || _a === void 0 ? void 0 : _a.set({
            hour: (_b = value === null || value === void 0 ? void 0 : value.hour()) !== null && _b !== void 0 ? _b : 0,
            minute: (_c = value === null || value === void 0 ? void 0 : value.minute()) !== null && _c !== void 0 ? _c : 0,
            second: (_d = value === null || value === void 0 ? void 0 : value.second()) !== null && _d !== void 0 ? _d : 0,
            millisecond: (_e = value === null || value === void 0 ? void 0 : value.millisecond()) !== null && _e !== void 0 ? _e : 0,
        });
        setCurrentDate(newDateTime);
        if (onChange)
            onChange(newDateTime, null, { changeType: "time" });
    };
    const formattedDate = !isFocused && picker === "date" ? formatDateWithRelativeDay : format;
    const timePickerValue = (() => {
        if (_.isFunction(onTimeChange))
            return timeValue;
        if (currentDate)
            return currentTime;
        return undefined;
    })();
    const renderTimeFooter = () => (React.createElement("div", { className: "items-center px-1 py-3 flex justify-between" },
        React.createElement("p", { className: "text-textSubtle mr-4" }, timePickerLabel),
        React.createElement("div", { className: "flex-1", onMouseDown: (e) => e.stopPropagation(), onKeyDown: (e) => e.stopPropagation() },
            React.createElement(TimePicker, { dsVersion: "2.0", size: "medium", value: timePickerValue, isClearable: true, disabled: !currentDate, onChange: handleTimeChange, testId: getTestId({ testId, appendText: "date" }), minTime: minTime, maxTime: maxTime }))));
    const datePickerWrapperClasses = cx("flex flex-col w-full", !children && inputWrapperSpacing[size]);
    const renderCustomTrigger = () => {
        const shouldDisplayCustomTrigger = isValidElement(children) && startDate === undefined;
        if (!shouldDisplayCustomTrigger)
            return null;
        const _children = children;
        const triggerClasses = cx(_children.props.className, `${uniqueKey}-custom-trigger`);
        const clonedChild = cloneElement(_children, {
            className: triggerClasses,
            "aria-label": `${ariaLabel !== null && ariaLabel !== void 0 ? ariaLabel : label}, toggle calendar`,
            "aria-labelledby": ariaLabelledby,
            "aria-describedby": ariaDescribedBy,
        });
        return (React.createElement("span", { role: "presentation", className: childrenContainerClasses, onClick: () => setOpen((prev) => !prev) }, clonedChild));
    };
    const getAriaDescribedBy = () => {
        if (hasError) {
            return ariaDescribedBy;
        }
        return customTextId;
    };
    const getScreenReaderText = () => {
        let text = ` Enter ${picker} in format ${format}`;
        if (showTimePicker && picker === "date") {
            text += ` and time in format Hour : Minute Am/PM`;
        }
        return (React.createElement("span", { "aria-hidden": true, id: customTextId, className: "sr-only" }, text));
    };
    return (React.createElement(React.Fragment, null,
        getScreenReaderText(),
        React.createElement("div", { "data-ds-version": "2.0", className: datePickerWrapperClasses, onKeyDown: (e) => {
                if (e.key === "Escape") {
                    setOpen(false);
                    e.stopPropagation();
                }
            }, onMouseEnter: () => {
                setToolTipVisible(checkTooltipVisibility() && !isFocused);
            }, title: "" },
            label && React.createElement(Label, { label: label, size: size }),
            renderCustomTrigger(),
            React.createElement(Tooltip, { placement: "bottom", visible: toolTipVisible, tooltip: currentTooltipData }, startDate == undefined ? (React.createElement(DATEPICKER
            //Accessibility props
            , { "aria-label": ariaLabel !== null && ariaLabel !== void 0 ? ariaLabel : label, "aria-labelledby": ariaLabelledby, "aria-describedby": getAriaDescribedBy(), "aria-required": ariaRequired, open: open, ref: combinedRef, locale: locale, format: picker == "week" ? customWeekStartEndFormat : formattedDate, prevIcon: React.createElement(PrevIcon, null), nextIcon: React.createElement(NextIcon, null), superPrevIcon: React.createElement(PrevIcon, null), superNextIcon: React.createElement(NextIcon, null), picker: picker, panelRender: (node) => {
                    var _a;
                    if (!isValidElement(node))
                        return null;
                    return cloneElement(node, {
                        className: `${(_a = node.props) === null || _a === void 0 ? void 0 : _a.className} ${allowYearSelectionClasss} notranslate`,
                    });
                }, onChange: onDateChange, onPanelChange: onPanelChange, onOpenChange: onOpenChange, disabled: disabled, value: (value === null || value === void 0 ? void 0 : value.isValid()) ? value : undefined, status: hasError ? "error" : undefined, defaultValue: picker == "week" ? moment() : undefined, placeholder: renderPlaceHolder(), className: `${styles} ${uniqueKey}`, suffixIcon: showIcon ? prefixIconMapping[picker] : undefined, showToday: false, allowClear: isClearable, disabledDate: disableDate, inputReadOnly: inputReadOnly, onBlur: handleOnBlur, onFocus: () => setIsFocused(true), renderExtraFooter: showTimePicker && picker == "date" && footerVisibility
                    ? renderTimeFooter
                    : undefined, "data-test-id": getTestId({
                    testId,
                    appendText: `${picker}-picker`,
                }), getPopupContainer: getPopupContainer })) : (React.createElement("div", { className: disabled ? "cursor-not-allowed" : "" },
                React.createElement(RangePicker
                //Accessibility props
                , { "aria-label": ariaLabel !== null && ariaLabel !== void 0 ? ariaLabel : label, "aria-labelledby": ariaLabelledby, "aria-describedby": getAriaDescribedBy(), "aria-required": ariaRequired, open: open, ref: combinedRef, format: formattedDate, onOpenChange: onOpenChange, onPanelChange: onPanelChange, className: `${styles} ${uniqueKey}`, dropdownClassName: "notranslate", suffixIcon: showIcon ? (React.createElement(CalendarScheduleOutlined, { variant: disabled ? "subtle" : "default" })) : undefined, prevIcon: React.createElement(PrevIcon, null), nextIcon: React.createElement(NextIcon, null), superPrevIcon: React.createElement(PrevIcon, null), superNextIcon: React.createElement(NextIcon, null), placeholder: getRangePlaceHolderText(), status: hasError ? "error" : undefined, disabled: [true, disabled], value: [startDate, defaultEnd], defaultValue: [startDate, defaultEnd], allowClear: false, onChange: onDateRangeChange, disabledDate: disableDate, inputReadOnly: inputReadOnly, onBlur: handleOnBlur, onFocus: () => setIsFocused(true), renderExtraFooter: showTimePicker && picker == "date" && footerVisibility
                        ? renderTimeFooter
                        : undefined, "data-test-id": getTestId({
                        testId,
                        appendText: `${picker}-picker`,
                    }) })))))));
});
DatePickerV2.displayName = "DatePicker";
//# sourceMappingURL=DatePicker.js.map
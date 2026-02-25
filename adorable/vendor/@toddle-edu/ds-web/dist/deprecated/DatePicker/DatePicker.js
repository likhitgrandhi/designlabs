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
import React, { useEffect, useState, useMemo, isValidElement, cloneElement, useRef, useImperativeHandle, forwardRef, useCallback, } from "react";
import cx from "classnames";
import _ from "lodash";
import { getFormat, getStart, getEnd, removeHoverStyles, PrevIcon, NextIcon, handleHover, PLACEHOLDER_DATE, } from "../DatePickerV2/Utils";
import { DatePicker as AntDatePicker } from "antd";
import { Tooltip } from "../Tooltip";
import { CalendarScheduleOutlined, CalendarOutlined, CalendarScheduleYearOutlined, CalendarScheduleWeekOutlined, } from "@toddle-edu/ds-icons";
import moment from "moment";
import locale from "antd/es/date-picker/locale/en_US";
import { TimePicker } from "../TimePicker";
import { useDSContext } from "../../Utils/DSContext";
import { getTestId } from "../../Utils/commonHelpers";
import { DatePickerV3 } from "../../components/DatePicker";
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
const DatePicker = forwardRef(({ picker = "date", format, value = null, label, variant = "outlined", size = "medium", isClearable = false, disabled = false, disabledDays = [], minDate = null, maxDate = null, startDate, hasError = false, onChange, children, inputReadOnly = false, showDay = false, showTimePicker = false, testId, initialTime, minTime, maxTime, timePickerLabel = "Set time (optional)", customDefaultString = "", allowYearSelection = true, 
// Accessibility props
"aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, "aria-describedby": ariaDescribedBy, "aria-required": ariaRequired, }, ref) => {
    const { language = "en" } = useDSContext();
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
    format = getFormat(picker, format);
    const [panelChangeHelper, setPanelChangeHelper] = useState(true);
    const [currentMode, setCurrentMode] = useState(["date", "date"]);
    const [fromPanel, setFromPanel] = useState("");
    const [open, setOpen] = useState(false);
    const uniqueKey = useMemo(() => _.uniqueId("datepicker-"), []);
    const [toolTipVisible, setToolTipVisible] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [currentTime, setCurrentTime] = useState(getDefaultTime());
    const [footerVisibility, setFooterVisibility] = useState(true);
    const datePickerRef = useRef(null);
    const combinedRef = composeRefs(ref, datePickerRef);
    const isCustomTriggerClicked = useRef(false);
    const datePickerDescriptionId = useMemo(() => _.uniqueId("date-picker-custom-text"), []);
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
        if (!currentDate) {
            setCurrentTooltipData("");
        }
    }, [currentDate]);
    const handleClickOutside = useCallback((event) => {
        var _a, _b;
        const target = event.target;
        const isClickInsideDatePicker = target.closest(".ant-picker-panel-container");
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
            if (!isClickInsideDatePicker && !isClickOnDatePickerInput)
                return false;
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
    const { RangePicker } = AntDatePicker;
    const getRangePlaceHolderText = () => {
        const today = moment();
        // Priority 1: customDefaultString (only when not focused)
        if ((customDefaultString === null || customDefaultString === void 0 ? void 0 : customDefaultString.length) && !isFocused) {
            return [customDefaultString, customDefaultString];
        }
        // Determine format
        const formatToUse = format || getFormat(picker, format);
        const formatString = Array.isArray(formatToUse)
            ? formatToUse[0]
            : formatToUse;
        // Build base date with optional time
        let displayDate = today;
        let displayFormat = formatString;
        if (showTimePicker && picker === "date" && currentTime) {
            displayDate = today.clone().set({
                hour: currentTime.hour(),
                minute: currentTime.minute(),
                second: currentTime.second(),
                millisecond: currentTime.millisecond(),
            });
            displayFormat = `${formatString}, h:mm A`;
        }
        const formattedDate = displayDate.format(displayFormat);
        return [formattedDate, formattedDate];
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
    const iconStateClasses = cx({
        "!text-iconActive": (value || open) && !disabled,
        "!text-iconSubtle group-hover:!text-iconHover": !value && !open && !disabled,
        "!text-iconDisabled": disabled,
    });
    //prefix icon mapping for different pickers
    const prefixIconMapping = {
        date: React.createElement(CalendarScheduleOutlined, { className: iconStateClasses }),
        month: React.createElement(CalendarOutlined, { className: iconStateClasses }),
        year: React.createElement(CalendarScheduleYearOutlined, { className: iconStateClasses }),
        week: React.createElement(CalendarScheduleWeekOutlined, { className: iconStateClasses }),
    };
    const styles = children && startDate == undefined
        ? cx("h-0 w-0 overflow-hidden border-0", {
            ["hidden"]: disabled,
        })
        : cx("group w-full rounded-1.5", variant == "outlined" ? (size == "medium" ? "h-10" : "h-12") : "", variant == "outlined" ? "px-4" : "p-0", !!customDefaultString ? "custom-placeholder" : null);
    const childrenContainerClasses = cx("w-max", disabled && "pointer-events-none");
    const allowYearSelectionClasss = cx(!allowYearSelection && "disable-year-selection");
    function checkTooltipVisibility() {
        const content = document.querySelector(`.${uniqueKey} input:not([disabled])`);
        if (content)
            setCurrentTooltipData(content.value);
        if (content && content.scrollWidth > content.clientWidth)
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
    const formattedDate = !isFocused && picker === "date" ? formatDateWithRelativeDay : format;
    const renderTimeFooter = () => (React.createElement("div", { className: "items-center px-1 py-3 flex justify-between" },
        React.createElement("p", { className: "text-textSubtle mr-4" }, timePickerLabel),
        React.createElement("div", { className: "flex-1", onKeyDown: (e) => {
                e.stopPropagation();
            }, onMouseDown: (e) => {
                e.stopPropagation();
            } },
            React.createElement(TimePicker, { size: "medium", value: currentDate ? currentTime : undefined, isClearable: true, disabled: !currentDate, onChange: (value) => {
                    var _a, _b, _c, _d, _e;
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
                }, testId: getTestId({ testId, appendText: "date" }), minTime: minTime, maxTime: maxTime }))));
    const renderPlaceHolder = () => {
        // Priority 1: customDefaultString (only when not focused)
        if ((customDefaultString === null || customDefaultString === void 0 ? void 0 : customDefaultString.length) && !isFocused) {
            return customDefaultString;
        }
        const today = moment();
        const formatToUse = format || getFormat(picker, format);
        const formatString = Array.isArray(formatToUse)
            ? formatToUse[0]
            : formatToUse;
        if (picker === "week") {
            const weekStart = today.clone().startOf("week");
            const weekEnd = today.clone().endOf("week");
            return `${weekStart.format("D MMM")} - ${weekEnd.format("D MMM YYYY")}`;
        }
        // Include time in placeholder if showTimePicker is enabled with currentTime
        if (showTimePicker && picker === "date" && currentTime) {
            const todayWithTime = moment(PLACEHOLDER_DATE).clone().set({
                hour: currentTime.hour(),
                minute: currentTime.minute(),
                second: currentTime.second(),
                millisecond: currentTime.millisecond(),
            });
            return todayWithTime.format(`${formatString}, h:mm A`);
        }
        return moment(PLACEHOLDER_DATE).locale(language).format(formatString);
    };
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
            "aria-expanded": open,
            "aria-haspopup": "dialog",
        });
        return (React.createElement("span", { role: "none", className: childrenContainerClasses, onClick: () => setOpen((prev) => !prev) }, clonedChild));
    };
    const getAriaDescribedBy = () => {
        if (hasError) {
            return ariaDescribedBy;
        }
        if (value)
            return;
        return datePickerDescriptionId;
    };
    const getInputInfoText = () => {
        if (picker === "week")
            return;
        let text = `Try ${moment(PLACEHOLDER_DATE).format(format)}`;
        if (showTimePicker && picker === "date") {
            const formatWithTime = `${format}, h:mm A`;
            text = `Try ${moment(PLACEHOLDER_DATE).format(formatWithTime)}`;
        }
        return (React.createElement("span", { "aria-hidden": true, id: datePickerDescriptionId, className: "sr-only" }, text));
    };
    return (React.createElement(React.Fragment, null,
        getInputInfoText(),
        React.createElement("div", { "data-ds-version": "1.0", className: "flex flex-col w-full", onKeyDown: (e) => {
                if (e.key === "Escape") {
                    setOpen(false);
                    e.stopPropagation();
                }
            }, onMouseEnter: () => {
                setToolTipVisible(checkTooltipVisibility() && !isFocused);
            }, title: "", role: "none" },
            label && (React.createElement("label", { htmlFor: uniqueKey, className: "text-label-2 pb-2 line-height-24 w-fit" }, label)),
            renderCustomTrigger(),
            React.createElement(Tooltip, { placement: "bottom", visible: toolTipVisible, tooltip: currentTooltipData }, startDate == undefined ? (React.createElement(AntDatePicker
            //Accessibility props
            , { "aria-label": ariaLabel !== null && ariaLabel !== void 0 ? ariaLabel : label, "aria-labelledby": ariaLabelledby, "aria-describedby": getAriaDescribedBy(), "aria-required": ariaRequired, open: open, id: uniqueKey, ref: combinedRef, locale: locale, format: picker == "week" ? customWeekStartEndFormat : formattedDate, prevIcon: React.createElement(PrevIcon, null), nextIcon: React.createElement(NextIcon, null), superPrevIcon: React.createElement(PrevIcon, null), superNextIcon: React.createElement(NextIcon, null), picker: picker, panelRender: (node) => {
                    var _a;
                    if (!isValidElement(node))
                        return null;
                    return cloneElement(node, {
                        className: `${(_a = node.props) === null || _a === void 0 ? void 0 : _a.className} ${allowYearSelectionClasss} notranslate`,
                    });
                }, onChange: onDateChange, onPanelChange: onPanelChange, onOpenChange: onOpenChange, disabled: disabled, value: (value === null || value === void 0 ? void 0 : value.isValid()) ? value : undefined, status: hasError ? "error" : undefined, defaultValue: picker == "week" ? moment() : undefined, placeholder: renderPlaceHolder(), bordered: variant == "outlined", className: `${styles} ${uniqueKey}`, suffixIcon: prefixIconMapping[picker], showToday: false, allowClear: isClearable, disabledDate: disableDate, inputReadOnly: inputReadOnly, onBlur: handleOnBlur, onFocus: () => setIsFocused(true), renderExtraFooter: showTimePicker && picker == "date" && footerVisibility
                    ? renderTimeFooter
                    : undefined, "data-test-id": getTestId({
                    testId,
                    appendText: `${picker}-picker`,
                }), "aria-invalid": hasError })) : (React.createElement("div", { className: disabled ? "cursor-not-allowed" : "" },
                React.createElement(RangePicker
                //Accessibility props
                , { "aria-label": ariaLabel !== null && ariaLabel !== void 0 ? ariaLabel : label, "aria-labelledby": ariaLabelledby, "aria-describedby": getAriaDescribedBy(), "aria-required": ariaRequired, open: open, id: uniqueKey, ref: combinedRef, format: formattedDate, bordered: variant == "outlined", onOpenChange: onOpenChange, onPanelChange: onPanelChange, className: `${styles} ${uniqueKey}`, dropdownClassName: "notranslate", suffixIcon: React.createElement(CalendarScheduleOutlined, { variant: disabled ? "subtle" : "default" }), prevIcon: React.createElement(PrevIcon, null), nextIcon: React.createElement(NextIcon, null), superPrevIcon: React.createElement(PrevIcon, null), superNextIcon: React.createElement(NextIcon, null), placeholder: getRangePlaceHolderText(), status: hasError ? "error" : undefined, disabled: [true, disabled], value: [startDate, defaultEnd], defaultValue: [startDate, defaultEnd], allowClear: false, onChange: onDateRangeChange, disabledDate: disableDate, inputReadOnly: inputReadOnly, onBlur: handleOnBlur, onFocus: () => setIsFocused(true), renderExtraFooter: showTimePicker && picker == "date" && footerVisibility
                        ? renderTimeFooter
                        : undefined, "data-test-id": getTestId({
                        testId,
                        appendText: `${picker}-picker`,
                    }), "aria-invalid": hasError })))))));
});
const DatePickerSelector = React.forwardRef((props, ref) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    if (finalDsVersion !== "2.0") {
        return React.createElement(DatePicker, Object.assign({ ref: ref }, rest));
    }
    // Default to new V3 implementation for v2.0
    return React.createElement(DatePickerV3, Object.assign({ ref: ref }, rest));
});
DatePickerSelector.displayName = "DatePicker";
DatePicker.displayName = "DatePicker";
export { DatePickerSelector as DatePicker };
//# sourceMappingURL=DatePicker.js.map
import React, { useEffect, useState, useMemo, isValidElement, cloneElement, useImperativeHandle, forwardRef, useRef, useCallback, } from "react";
import cx from "classnames";
import _ from "lodash";
import { getFormat, getStart, getEnd, removeHoverStyles, PrevIcon, NextIcon, handleHover, getRelativeSuffix, getDefaultTime, getRangePlaceholderText, renderSelectedDaysFooter, renderPlaceHolder, PLACEHOLDER_DATE, } from "./Utils";
import { DatePicker as AntDatePicker } from "antd";
import { Tooltip } from "../../deprecated/Tooltip";
import { CalendarScheduleOutlined, CalendarOutlined, CalendarScheduleYearOutlined, CalendarScheduleWeekOutlined, RightArrowOutlined, WarningTriangleFilled, CloseCircleFilled, } from "@toddle-edu/ds-icons";
import moment from "moment";
import locale from "antd/es/date-picker/locale/en_US";
import { useDSContext } from "../../Utils/DSContext";
import { getTestId, inputWrapperSizeStyleMap, inputWrapperSpacing, } from "../../Utils/commonHelpers";
import { Label } from "../Label";
import composeRefs from "@seznam/compose-react-refs";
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
const closeIcon = React.createElement(CloseCircleFilled, { size: "xx-small", variant: "subtle" });
const createIcon = (IconComponent, size, variant, open, isFocused, isDisabled) => {
    const iconStateClasses = cx(open || isFocused
        ? "icon-active"
        : isDisabled
            ? "!icon-disabled"
            : "icon-secondary group-hover:!icon-hover");
    return (React.createElement(IconComponent, { className: iconStateClasses, size: variant === "outlined" ? iconSizeMap[size] : "xx-small" }));
};
// Factory function to create the prefixIconMapping based on the props
export const getPrefixIconMapping = (size, variant, open, isFocused, isDisabled) => ({
    date: createIcon(CalendarScheduleOutlined, size, variant, open, isFocused, isDisabled),
    month: createIcon(CalendarOutlined, size, variant, open, isFocused, isDisabled),
    year: createIcon(CalendarScheduleYearOutlined, size, variant, open, isFocused, isDisabled),
    week: createIcon(CalendarScheduleWeekOutlined, size, variant, open, isFocused, isDisabled),
    range: createIcon(CalendarScheduleWeekOutlined, size, variant, open, isFocused, isDisabled),
});
const CONSTANTS = {
    ERROR_ICON_POSITIONS: {
        WITH_CLEAR: "34px",
        WITHOUT_CLEAR: "10px",
    },
    SELECTORS: {
        FIRST_PANEL: ".date-picker-v2-panel:not(.date-picker-v2-panel-single-trigger) .ant-picker-range-wrapper .ant-picker-panel:nth-child(1)",
        SECOND_PANEL: ".date-picker-v2-panel:not(.date-picker-v2-panel-single-trigger) .ant-picker-range-wrapper .ant-picker-panel:nth-child(2)",
        PICKER_PANEL_CONTAINER: ".ant-picker-panel-container",
        RANGE_TRIGGER: ".date-picker-v2-range-trigger",
        SINGLE_TRIGGER_FIRST_PANEL: ".date-picker-v2-panel-single-trigger .ant-picker-panel:nth-child(1)",
        SINGLE_TRIGGER_SECOND_PANEL: ".date-picker-v2-panel-single-trigger .ant-picker-panel:nth-child(2)",
    },
};
export const DatePickerV3 = forwardRef(({ picker = "date", format, value: dateTimeValue = null, label, subText = "", labelSuffix, labelPrefix, titleSuffix, variant = "outlined", size = "medium", isClearable = false, disabled = false, disabledDays = [], minDate = null, maxDate = null, startDate, endDate, hasError = false, onChange, children, inputReadOnly = false, showDay = false, showTimePicker = false, testId, initialTime, customDefaultString = "", allowYearSelection = true, showIcon = true, placement = "bottomLeft", onStartDateChange, onEndDateChange, 
// showSetTime = false,
getPopupContainer, 
// Accessibility props
"aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, "aria-describedby": ariaDescribedBy, "aria-required": ariaRequired, }, ref) => {
    const showSetTime = false; // This prop is not used in the current implementation, setting it to false
    const { language } = useDSContext();
    const antPicker = picker;
    const value = useMemo(() => (dateTimeValue ? dateTimeValue === null || dateTimeValue === void 0 ? void 0 : dateTimeValue.clone() : null), [dateTimeValue]);
    const [setTime, setSetTime] = useState(false);
    // Function to check if the time picker should be visible
    const isTimePickerVisible = () => {
        if (!showTimePicker)
            return false;
        // Although showSetTime is not used, we keep the logic for future use
        if (showSetTime && !setTime) {
            return false;
        }
        return true;
    };
    const _format = getFormat(picker, format, isTimePickerVisible());
    locale.lang.monthFormat = "MMMM";
    const [panelChangeHelper, setPanelChangeHelper] = useState(true);
    const [currentMode, setCurrentMode] = useState(["date", "date"]);
    const [fromPanel, setFromPanel] = useState("");
    const [rangeEndFromPanel, setRangeEndFromPanel] = useState("");
    const [open, setOpen] = useState(false);
    const [isWeekSelected, setIsWeekSelected] = useState(true);
    const [isMonthSelected, setIsMonthSelected] = useState(() => {
        if (picker === "month" && value)
            return true;
        return false;
    });
    const [singleTriggerMenuOpen, setSingleTriggerMenuOpen] = useState(false);
    const uniqueKey = useMemo(() => _.uniqueId("datepicker-"), []);
    const datePickerDescriptionId = useMemo(() => _.uniqueId("date-picker-custom-text"), []);
    const [toolTipVisible, setToolTipVisible] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [footerVisibility, setFooterVisibility] = useState(true);
    const datePickerRef = useRef(null);
    const combinedRef = composeRefs(ref, datePickerRef);
    const isCustomTriggerClicked = useRef(false);
    // State to keep track of the active input in the range picker
    // This is used to determine which input (start or end) is currently focused
    const [rangeActiveInput, setRangeActiveInput] = useState(null);
    // For internal state management - always maintain internal state like V2
    const [internalDate, setInternalDate] = useState(value);
    const [multiTriggerRange, setMultiTriggerRange] = useState({
        start: startDate || null,
        end: value || null,
    });
    const [range, setRange] = useState(() => {
        return {
            start: startDate || null,
            end: endDate || null,
        };
    });
    const [currentTooltipData, setCurrentTooltipData] = useState("");
    // Utility function to validate and sanitize moment values for RangePicker
    const sanitizeMomentValue = (momentValue) => {
        if (!momentValue)
            return null;
        if (!moment.isMoment(momentValue))
            return null;
        if (!momentValue.isValid())
            return null;
        return momentValue;
    };
    // Sync internal state with value prop when it changes (like V2)
    useEffect(() => {
        setInternalDate(value);
    }, [value]);
    // Use internal state for display (V2 approach)
    const currentDate = internalDate;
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
    useEffect(() => {
        setCurrentTooltipData((prev) => {
            if (!currentDate) {
                return "";
            }
            return prev;
        });
    }, [currentDate]);
    const handleClickOutside = useCallback((event) => {
        var _a, _b;
        const target = event.target;
        const isClickInsideDatePicker = target.closest(CONSTANTS.SELECTORS.PICKER_PANEL_CONTAINER);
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
    // This effect is used to set the visibility of the first and second panels for old range picker
    useEffect(() => {
        var _a;
        const firstPanel = document.querySelector(CONSTANTS.SELECTORS.FIRST_PANEL);
        const secondPanel = document.querySelector(CONSTANTS.SELECTORS.SECOND_PANEL);
        if (!open) {
            setFromPanel("");
            removeHoverStyles();
            return;
        }
        if (_.some(["month", "year"], (picker) => _.includes(currentMode, picker))) {
            // if current picker is month or year, set the first panel visible
            firstPanel === null || firstPanel === void 0 ? void 0 : firstPanel.setAttribute("style", "display:inline-flex");
            secondPanel === null || secondPanel === void 0 ? void 0 : secondPanel.setAttribute("style", "display:none");
        }
        else if (_.isEqual(currentMode, ["date", "date"])) {
            // if current picker is date...
            if (fromPanel === "month" ||
                (multiTriggerRange &&
                    (!multiTriggerRange.end ||
                        ((_a = multiTriggerRange.start) === null || _a === void 0 ? void 0 : _a.isSame(multiTriggerRange.end, "month"))))) {
                // and we navigated to date picker from month picker
                // OR if start and end dates are the same month, show first panel
                firstPanel === null || firstPanel === void 0 ? void 0 : firstPanel.setAttribute("style", "display:inline-flex");
                secondPanel === null || secondPanel === void 0 ? void 0 : secondPanel.setAttribute("style", "display:none");
            }
            else {
                // If start and end dates are not the same month, show second panel
                firstPanel === null || firstPanel === void 0 ? void 0 : firstPanel.setAttribute("style", "display:none");
                secondPanel === null || secondPanel === void 0 ? void 0 : secondPanel.setAttribute("style", "display:inline-flex");
            }
        }
        removeHoverStyles();
    }, [panelChangeHelper, open, currentMode, fromPanel, multiTriggerRange]);
    useEffect(() => {
        setMultiTriggerRange((prevRange) => {
            const newRange = {
                start: sanitizeMomentValue(startDate || null),
                end: sanitizeMomentValue(value || null), // Use the value prop as endDate for controlled mode
            };
            // If startDate is greater than endDate, clear the endDate
            if (newRange.start &&
                newRange.end &&
                newRange.start.isAfter(newRange.end)) {
                newRange.end = null;
            }
            // Only update if there's an actual change
            if (!_.isEqual(newRange.start, prevRange.start) ||
                !_.isEqual(newRange.end, prevRange.end)) {
                return newRange;
            }
            return prevRange;
        });
    }, [startDate, value]);
    useEffect(() => {
        // Handle controlled vs uncontrolled mode more granularly
        const isStartControlled = startDate !== undefined;
        const isEndControlled = endDate !== undefined;
        // Calculate new range based on prop changes with validation
        const newRange = {
            start: isStartControlled
                ? sanitizeMomentValue(startDate || null)
                : range.start,
            end: isEndControlled ? sanitizeMomentValue(endDate || null) : range.end,
        };
        // If startDate is controlled and changed, check if we need to clear the end date
        if (isStartControlled && newRange.start && newRange.end) {
            // If new start date is greater than current end date, clear the end date
            if (newRange.start.isAfter(newRange.end)) {
                newRange.end = null;
            }
        }
        setRange(newRange);
    }, [startDate, endDate, range.start, range.end]);
    //hoverevent listener
    useEffect(() => {
        document.addEventListener("mouseover", handleHover);
        return () => {
            document.removeEventListener("mouseover", handleHover);
        };
    }, []);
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
        const currentSecondaryMode = currentMode[1];
        const secondaryMode = mode[1];
        // Handle transition from month view to date view
        const isTransitionFromMonthToDate = currentSecondaryMode === "month" && secondaryMode === "date";
        setFromPanel((prev) => {
            if (isTransitionFromMonthToDate) {
                return "month";
            }
            return prev;
        });
        setCurrentMode(mode);
        // Determine footer visibility based on picker mode
        setFooterVisibility(() => {
            // If the picker is normal date picker, mode is a single string (date/month/year)
            const isSingleModeMonthOrYear = !Array.isArray(mode) && (mode === "month" || mode === "year");
            // If the picker is double trigger range picker, mode is an array
            // first value is the base picker (date), 2nd value is the secondary picker (month/year)
            const isRangeModeMonthOrYear = Array.isArray(mode) &&
                (secondaryMode === "month" || secondaryMode === "year");
            const shouldHideFooter = isSingleModeMonthOrYear || isRangeModeMonthOrYear;
            return shouldHideFooter ? false : showTimePicker;
        });
        setPanelChangeHelper(!panelChangeHelper);
        (_a = datePickerRef.current) === null || _a === void 0 ? void 0 : _a.focus();
        setOpen(true);
    };
    // This effect is used to set the active input in single trigger range picker
    // It checks which input is currently focused and updates the state accordingly
    useEffect(() => {
        if (picker !== "range")
            return;
        const container = document.querySelector(CONSTANTS.SELECTORS.RANGE_TRIGGER);
        if (!container)
            return;
        const handleFocusIn = (event) => {
            const target = event.target;
            if (!target || target.tagName.toLowerCase() !== "input")
                return;
            const inputWrapperDivs = container.querySelectorAll("div");
            setRangeActiveInput(() => {
                if (inputWrapperDivs.length < 3) {
                    return null;
                }
                // First div contains the start date input wrapper
                const startInputWrapper = inputWrapperDivs[0];
                // Third div contains the end date input wrapper (inputWrapperDivs[1] is the separator)
                const endInputWrapper = inputWrapperDivs[2];
                if (startInputWrapper.classList.contains("ant-picker-input-active")) {
                    return "start";
                }
                else if (endInputWrapper.classList.contains("ant-picker-input-active")) {
                    return "end";
                }
                else {
                    return null;
                }
            });
        };
        container.addEventListener("focusin", handleFocusIn);
        return () => {
            container.removeEventListener("focusin", handleFocusIn);
        };
    }, []);
    // This function is used to handle the panel change for single trigger range picker
    // This makes sure that the footer visibility is set correctly based on the SELECTED MODE & SELECTED INPUT
    // If someone changes the mode to month in the start input, the footer should be hidden only in
    // start picker and not in end picker if it's date & vice versa
    const onSingleTriggerPanelChange = (value, mode) => {
        setCurrentMode(mode);
        if (Array.isArray(mode)) {
            // Determine which input index to check based on active input
            const inputIndex = rangeActiveInput === "start"
                ? 0
                : rangeActiveInput === "end"
                    ? 1
                    : null;
            if (inputIndex !== null) {
                const currentInputMode = mode[inputIndex];
                const previousInputMode = currentMode[inputIndex];
                // Check if transitioning from month mode to date mode for the active input
                const isTransitionFromMonthToDate = previousInputMode === "month" && currentInputMode === "date";
                // Update rangeEndFromPanel state based on transition for end trigger only
                if (rangeActiveInput === "end") {
                    setRangeEndFromPanel((prev) => {
                        if (isTransitionFromMonthToDate) {
                            return "month";
                        }
                        return prev;
                    });
                }
                // Hide footer for month/year modes, show for date mode
                // This ensures the footer is only visible when in date selection mode
                setFooterVisibility((prevVisibility) => {
                    if (currentInputMode === "month" || currentInputMode === "year") {
                        return false;
                    }
                    else if (currentInputMode === "date") {
                        return true;
                    }
                    return prevVisibility;
                });
            }
        }
        setPanelChangeHelper(!panelChangeHelper);
    };
    // Triggering the onSingleTriggerPanelChange function when activeInput changes to make sure footer visibility is set correctly
    useEffect(() => {
        onSingleTriggerPanelChange(value, currentMode);
    }, [rangeActiveInput, currentMode, value]);
    // this function runs when the calendar is closed, hence open is false always,
    // so in custom trigger setOpen made open = false, and the click on trigger makes it open = true,
    // thus instant closing and opening was seen, to handle this if(isValidElement(children)) return !open; is used.
    const onOpenChange = (open) => {
        setOpen(() => {
            if (isValidElement(children) && isCustomTriggerClicked.current) {
                return !open;
            }
            return open;
        });
    };
    //function that runs when date is selected for date/week/month/year picker
    const onDateChange = (selectedValue) => {
        // Handle week selection state
        setIsWeekSelected((prev) => {
            if (picker !== "week")
                return prev;
            return !!selectedValue;
        });
        // Handle month selection state
        setIsMonthSelected((prev) => {
            if (picker !== "month")
                return prev;
            return !!selectedValue;
        });
        const _value = isTimePickerVisible()
            ? selectedValue
            : selectedValue &&
                selectedValue.clone().set({
                    hour: 0,
                    minute: 0,
                    second: 0,
                    millisecond: 0,
                });
        // Update internal state only when in uncontrolled mode
        setInternalDate((prev) => {
            // If value prop is provided (controlled mode), don't update internal state
            if (dateTimeValue !== null && dateTimeValue !== undefined) {
                return prev;
            }
            // Otherwise, update with the new value (uncontrolled mode)
            return _value;
        });
        // Early return if no onChange callback provided
        if (!onChange)
            return;
        // Handle onChange calls based on picker type
        if (picker === "week" && selectedValue) {
            onChange(getStart(selectedValue, minDate), getEnd(selectedValue, maxDate), {
                changeType: picker,
            });
            return;
        }
        onChange(_value, null, { changeType: picker });
    };
    //function that runs when date is selected for range picker
    const onDateRangeChange = (dates) => {
        const newRange = {
            start: dates
                ? sanitizeMomentValue(dates[0]) ||
                    sanitizeMomentValue(startDate || null)
                : null,
            end: dates ? sanitizeMomentValue(dates[1]) : null,
        };
        setMultiTriggerRange(newRange);
        if (onChange && dates) {
            onChange(sanitizeMomentValue(dates[1]));
        }
    };
    const { RangePicker } = AntDatePicker;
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
                    current.clone().startOf("d") < moment(minDate, _format).startOf("d");
        if (maxDate)
            shouldDisable =
                shouldDisable ||
                    (current &&
                        current.clone().startOf("d") >
                            moment(maxDate, _format).startOf("d"));
        return shouldDisable;
    };
    const getPrefixIcon = useCallback(() => {
        if (!showIcon)
            return;
        const prefixIconMapping = getPrefixIconMapping(size, variant, open, isFocused, disabled);
        return prefixIconMapping[picker];
    }, [showIcon, picker, size, variant, open, isFocused, disabled]);
    const inputSizeAndSpacingClasses = cx(datePickerInputPlaceholderTextClassMap[size], inputWrapperSizeStyleMap[size]);
    const datePickerPanelClasses = cx("date-picker-v2-panel notranslate", {
        "v2-footer-hidden": !showSetTime,
        "disable-year-selection": !allowYearSelection,
    });
    const outlinedVariantClasses = useMemo(() => cx(`border-1 bg-surface-primary-enabled`, inputSizeAndSpacingClasses, isFocused && !hasError
        ? "!border-active"
        : "border-secondary hover:border-hover"), [inputSizeAndSpacingClasses, isFocused, hasError]);
    const inlineVariantClasses = cx("border-none date-picker-input-v2-inline", "hover:!bg-surface-primary-hover", isFocused && "!bg-surface-primary-active");
    const styles = children && startDate == undefined
        ? cx("h-0 w-0 overflow-hidden border-0", {
            ["hidden"]: disabled,
        })
        : cx("group w-full rounded-1.5 date-picker-input-v2", !!customDefaultString && !isFocused ? "custom-placeholder" : null, variant === "outlined" && outlinedVariantClasses, inputWrapperSizeStyleMap[size], variant === "inline" && inlineVariantClasses, disabled && (value || startDate) && "has-disabled-value", disabled && !(value || startDate) && "date-picker-input-disabled", isClearable && "has-clear-icon");
    const childrenContainerClasses = cx("w-max", disabled && "pointer-events-none");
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
    function checkRangeTooltipVisibility() {
        // For range picker, check both input fields
        const inputFields = document.querySelectorAll(`.${uniqueKey} input:not([disabled])`);
        if (inputFields.length === 0)
            return false;
        let hasOverflow = false;
        let tooltipData = "";
        inputFields.forEach((input) => {
            const inputElement = input;
            if (!inputElement)
                return;
            const inputRect = inputElement.getBoundingClientRect();
            const inputWidth = Math.ceil(inputRect.width);
            // Check if this input has text overflow
            if (inputElement.scrollWidth > inputWidth) {
                hasOverflow = true;
            }
            // Collect values from both inputs for tooltip
            if (inputElement.value) {
                tooltipData = tooltipData
                    ? `${tooltipData} - ${inputElement.value}`
                    : inputElement.value;
            }
        });
        setCurrentTooltipData(tooltipData);
        return hasOverflow;
    }
    const formatDateWithRelativeDay = (value) => {
        const targetDate = moment(value);
        const dateTimeFormat = Array.isArray(_format) ? _format[0] : _format;
        // If a custom format is provided, use it directly
        if (_format) {
            const formattedDate = targetDate.format(dateTimeFormat);
            // Add relative day suffix if showDay is true
            const daySuffix = getRelativeSuffix(targetDate, showDay);
            return `${formattedDate}${daySuffix}`;
        }
        const daySuffix = getRelativeSuffix(targetDate, showDay);
        // Get the appropriate format string
        const dateWithTime = targetDate.format(dateTimeFormat);
        const finalFormat = `${dateWithTime}${daySuffix}`;
        return finalFormat;
    };
    const handleOnBlur = () => {
        setIsFocused(false);
        setRangeActiveInput(null);
        /**
         * Clearing the current End Trigger's from panel when date picker is out of focus
         * Ex: User selects end date in different month, then selects a diff month again
         * for end date but does not selects a date & closes the DatePicker.
         * This setState will reset the end from panel value
         *
         */
        setRangeEndFromPanel("");
    };
    const getFormattedDate = () => {
        if (picker === "week") {
            return customWeekStartEndFormat;
        }
        else if (picker === "date" && !isFocused) {
            return formatDateWithRelativeDay;
        }
        else {
            return Array.isArray(_format) ? _format[0] : _format;
        }
    };
    const formattedDate = getFormattedDate();
    const datePickerWrapperClasses = cx("flex w-full", variant === "inline" ? "flex-row items-center" : "flex-col", inputWrapperSpacing[size]);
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
        return (React.createElement("span", { role: "none", className: childrenContainerClasses, onClick: () => {
                setOpen((prev) => !prev);
            } }, clonedChild));
    };
    const singleRangePickerTriggerClasses = cx(styles, uniqueKey, "date-picker-v2-range-trigger", {
        "prefix-icon-visible": showIcon,
    });
    const singleRangePickerPanelClasses = cx(datePickerPanelClasses, "date-picker-v2-panel-single-trigger", !footerVisibility ? "v2-range-footer-hidden" : "");
    const errorStyles = {
        position: "absolute",
        top: "8px",
        right: isClearable &&
            (((picker === "year" || picker === "date") && currentDate) ||
                (picker === "range" && (range.start || range.end)) ||
                (picker === "week" && isWeekSelected) ||
                (picker === "month" && isMonthSelected))
            ? CONSTANTS.ERROR_ICON_POSITIONS.WITH_CLEAR
            : CONSTANTS.ERROR_ICON_POSITIONS.WITHOUT_CLEAR,
    };
    const placeholderText = useMemo(() => {
        // When focused, show actual placeholder instead of customDefaultString
        const effectiveCustomString = isFocused ? "" : customDefaultString;
        // Get the user-provided format or use default
        const formatString = typeof format === "string" ? format : undefined;
        return renderPlaceHolder(effectiveCustomString, picker, showTimePicker, formatString, language);
    }, [picker, customDefaultString, isFocused, showTimePicker, format]);
    const rangePickerPlaceholderText = useMemo(() => {
        // When focused, clear customDefaultString to show today's date as placeholder
        // When not focused, use customDefaultString if provided, otherwise show today's date
        const effectiveCustomString = isFocused ? "" : customDefaultString;
        // Get the user-provided format or use default
        const formatString = format !== null && format !== void 0 ? format : undefined;
        return getRangePlaceholderText(effectiveCustomString, formatString, showTimePicker, language);
    }, [isFocused, customDefaultString, format, showTimePicker]);
    const handleSingleTriggerRangeOnChange = (values) => {
        if (!values) {
            setRange({ start: null, end: null });
            onStartDateChange === null || onStartDateChange === void 0 ? void 0 : onStartDateChange(null);
            onEndDateChange === null || onEndDateChange === void 0 ? void 0 : onEndDateChange(null);
            return;
        }
        const sanitizedStart = sanitizeMomentValue(values[0]);
        const sanitizedEnd = sanitizeMomentValue(values[1]);
        setRange({ start: sanitizedStart, end: sanitizedEnd });
        onStartDateChange === null || onStartDateChange === void 0 ? void 0 : onStartDateChange(sanitizedStart);
        onEndDateChange === null || onEndDateChange === void 0 ? void 0 : onEndDateChange(sanitizedEnd);
        /**
         * Clearing the current End Trigger's from panel when a date is selected
         * to make sure the correct Panel (1st or 2nd) is shown when datepicker is reopened
         *
         */
        setRangeEndFromPanel("");
    };
    useEffect(() => {
        const firstPanel = document.querySelector(CONSTANTS.SELECTORS.SINGLE_TRIGGER_FIRST_PANEL);
        const secondPanel = document.querySelector(CONSTANTS.SELECTORS.SINGLE_TRIGGER_SECOND_PANEL);
        // Check end trigger mode
        const isEndTriggerMonthOrYear = currentMode[1] === "month" || currentMode[1] === "year";
        const showFirstPanel = () => {
            firstPanel === null || firstPanel === void 0 ? void 0 : firstPanel.setAttribute("style", "display:inline-flex");
            secondPanel === null || secondPanel === void 0 ? void 0 : secondPanel.setAttribute("style", "display:none");
        };
        const showSecondPanel = () => {
            firstPanel === null || firstPanel === void 0 ? void 0 : firstPanel.setAttribute("style", "display:none");
            secondPanel === null || secondPanel === void 0 ? void 0 : secondPanel.setAttribute("style", "display:inline-flex");
        };
        const isStartInputActive = rangeActiveInput === "start";
        const isEndInputActive = rangeActiveInput === "end";
        const fromMonthPanel = rangeEndFromPanel === "month";
        const areDatesInDifferentMonths = range.start && range.end && !range.start.isSame(range.end, "month");
        if (isStartInputActive) {
            showFirstPanel();
            return;
        }
        if (isEndInputActive) {
            if (isEndTriggerMonthOrYear) {
                showFirstPanel();
                return;
            }
            if (areDatesInDifferentMonths && !fromMonthPanel) {
                showSecondPanel();
                return;
            }
            else {
                showFirstPanel();
                return;
            }
        }
    }, [
        singleTriggerMenuOpen,
        rangeActiveInput,
        currentMode,
        picker,
        range,
        rangeEndFromPanel,
    ]);
    const getAriaDescribedBy = () => {
        if (hasError) {
            return ariaDescribedBy !== null && ariaDescribedBy !== void 0 ? ariaDescribedBy : subText;
        }
        if (dateTimeValue)
            return;
        return datePickerDescriptionId;
    };
    const SingleTriggerRangePicker = (React.createElement("div", { className: disabled ? "cursor-not-allowed" : "" },
        React.createElement(RangePicker, { "aria-label": ariaLabel !== null && ariaLabel !== void 0 ? ariaLabel : label, "aria-labelledby": ariaLabelledby, "aria-describedby": getAriaDescribedBy(), "aria-required": ariaRequired, ref: combinedRef, id: uniqueKey, format: _format, onOpenChange: (open) => {
                setSingleTriggerMenuOpen(open);
            }, onPanelChange: onSingleTriggerPanelChange, className: singleRangePickerTriggerClasses, dropdownClassName: singleRangePickerPanelClasses, suffixIcon: getPrefixIcon(), prevIcon: React.createElement(PrevIcon, null), nextIcon: React.createElement(NextIcon, null), superPrevIcon: React.createElement(PrevIcon, null), allowEmpty: [true, true], value: [
                sanitizeMomentValue(range.start),
                sanitizeMomentValue(range.end),
            ], superNextIcon: React.createElement(NextIcon, null), placeholder: rangePickerPlaceholderText, disabled: [disabled, disabled], allowClear: isClearable, disabledDate: disableDate, onChange: handleSingleTriggerRangeOnChange, inputReadOnly: inputReadOnly, onBlur: handleOnBlur, clearIcon: closeIcon, onFocus: () => {
                setIsFocused(true);
            }, renderExtraFooter: () => picker === "range" && footerVisibility ? (React.createElement("div", { className: "flex border-t-1 border-secondary justify-end items-center" }, renderSelectedDaysFooter(range))) : undefined, "data-test-id": getTestId({
                testId,
                appendText: `${picker}-picker`,
            }), 
            /**
             * Time Picker Disabled in Single Trigger Range Picker
             * Uncomment the below code to enable time picker in single trigger range picker
             * If designers add it in future
             */
            // showTime={
            //   isTimePickerVisible() && {
            //     defaultValue: [
            //       getDefaultTime(value, initialTime) || moment(),
            //       getDefaultTime(value, initialTime) || moment(),
            //     ],
            //     format: "h:mm A",
            //   }
            // }
            separator: React.createElement(RightArrowOutlined, { size: "xxx-small", className: "icon-secondary" }), status: hasError ? "error" : undefined, placement: placement, "aria-invalid": hasError, getPopupContainer: getPopupContainer })));
    const RenderDatePicker = startDate == undefined ? (React.createElement(AntDatePicker
    //Accessibility props
    , { "aria-label": ariaLabel !== null && ariaLabel !== void 0 ? ariaLabel : label, "aria-labelledby": ariaLabelledby, "aria-describedby": getAriaDescribedBy(), "aria-required": ariaRequired, "aria-hidden": isValidElement(children), open: open, id: uniqueKey, ref: combinedRef, locale: locale, format: formattedDate, prevIcon: React.createElement(PrevIcon, null), nextIcon: React.createElement(NextIcon, null), superPrevIcon: React.createElement(PrevIcon, null), superNextIcon: React.createElement(NextIcon, null), picker: antPicker, panelRender: (node) => {
            if (!isValidElement(node))
                return null;
            const existingClasses = node.props.className;
            const finalDatePickerPanelClasses = cx(existingClasses, datePickerPanelClasses);
            return cloneElement(node, {
                className: finalDatePickerPanelClasses,
            });
        }, onChange: onDateChange, onSelect: (date) => {
            showTimePicker && onDateChange(date);
        }, onPanelChange: onPanelChange, onOpenChange: onOpenChange, disabled: disabled, value: (currentDate === null || currentDate === void 0 ? void 0 : currentDate.isValid()) ? currentDate : undefined, defaultValue: picker == "week" ? moment() : undefined, placeholder: placeholderText, className: `${styles} ${uniqueKey}`, suffixIcon: getPrefixIcon(), showToday: false, allowClear: isClearable, clearIcon: closeIcon, disabledDate: disableDate, inputReadOnly: inputReadOnly, onBlur: handleOnBlur, onFocus: () => setIsFocused(true), showTime: isTimePickerVisible() && {
            defaultValue: getDefaultTime(value, initialTime),
            format: "h:mm A",
        }, status: hasError ? "error" : undefined, placement: placement, "aria-invalid": hasError, "data-test-id": getTestId({
            testId,
            appendText: `${picker}-picker`,
        }), getPopupContainer: getPopupContainer })) : (React.createElement("div", { className: disabled ? "cursor-not-allowed" : "" },
        React.createElement(RangePicker
        //Accessibility props
        , { "aria-label": ariaLabel !== null && ariaLabel !== void 0 ? ariaLabel : label, "aria-labelledby": ariaLabelledby, "aria-describedby": getAriaDescribedBy(), "aria-required": ariaRequired, open: open, ref: combinedRef, id: uniqueKey, format: formattedDate, onOpenChange: onOpenChange, onPanelChange: onPanelChange, className: `${styles} ${uniqueKey}`, dropdownClassName: datePickerPanelClasses, suffixIcon: getPrefixIcon(), prevIcon: React.createElement(PrevIcon, null), nextIcon: React.createElement(NextIcon, null), superPrevIcon: React.createElement(PrevIcon, null), superNextIcon: React.createElement(NextIcon, null), placeholder: rangePickerPlaceholderText, disabled: [true, disabled], value: [
                sanitizeMomentValue(startDate),
                sanitizeMomentValue(multiTriggerRange.end),
            ], defaultValue: [
                sanitizeMomentValue(startDate),
                sanitizeMomentValue(multiTriggerRange.end),
            ], allowClear: isClearable, clearIcon: closeIcon, onChange: onDateRangeChange, disabledDate: disableDate, inputReadOnly: inputReadOnly, onBlur: handleOnBlur, onFocus: () => setIsFocused(true), "data-test-id": getTestId({
                testId,
                appendText: `${picker}-picker`,
            }), status: hasError ? "error" : undefined, placement: placement, "aria-invalid": hasError, getPopupContainer: getPopupContainer })));
    const labelClasses = cx({
        "w-full max-w-50": variant === "inline",
    });
    const wrapperClass = cx("relative w-full", {
        "flex flex-col": children,
        "border-b-1 border-semantic-error": hasError && variant === "inline" && !children,
    });
    const handleMouseEnter = () => {
        const tooltipCheck = picker === "range"
            ? checkRangeTooltipVisibility()
            : checkTooltipVisibility();
        setToolTipVisible(tooltipCheck && !isFocused);
    };
    const handleKeyDown = (e) => {
        if (e.key !== "Escape")
            return;
        setOpen(false);
        e.stopPropagation();
    };
    const getInputInfoText = () => {
        if (picker === "week")
            return;
        // Get the format string for screen reader
        const formatForScreenReader = Array.isArray(_format)
            ? _format[0]
            : _format;
        let text = `Try ${moment(PLACEHOLDER_DATE).format(formatForScreenReader)}`;
        if (showTimePicker && picker === "date") {
            text = `Try ${moment(PLACEHOLDER_DATE).format(formatForScreenReader)}`;
        }
        return (React.createElement("span", { "aria-hidden": true, id: datePickerDescriptionId, className: "sr-only" }, text));
    };
    return (React.createElement(React.Fragment, null,
        getInputInfoText(),
        React.createElement("div", { role: "none", "data-ds-version": "2.0", className: datePickerWrapperClasses, onKeyDown: handleKeyDown, onMouseEnter: handleMouseEnter },
            label && (React.createElement("div", { className: labelClasses }, React.createElement(Label, { label: label, size: size, subText: subText, suffix: labelSuffix, prefix: labelPrefix, titleSuffix: titleSuffix, htmlFor: uniqueKey }))),
            React.createElement("div", { className: wrapperClass },
                renderCustomTrigger(),
                React.createElement(Tooltip, { placement: "bottom", visible: toolTipVisible, tooltip: currentTooltipData }, picker === "range" ? SingleTriggerRangePicker : RenderDatePicker),
                hasError && !disabled && !children && (React.createElement(WarningTriangleFilled, { variant: "critical", style: errorStyles }))))));
});
DatePickerV3.displayName = "DatePicker";
//# sourceMappingURL=DatePicker.js.map
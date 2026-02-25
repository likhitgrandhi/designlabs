import moment from "moment";
import React from "react";
import cx from "classnames";
import { ChevronRightOutlined, ChevronLeftOutlined, } from "@toddle-edu/ds-icons";
export const PLACEHOLDER_DATE = "2001-01-01";
export const PrevIcon = () => {
    return React.createElement(ChevronLeftOutlined, { variant: "subtle", size: "xx-small" });
};
export const NextIcon = () => {
    return React.createElement(ChevronRightOutlined, { variant: "subtle", size: "xx-small" });
};
//Map to get the placeholder text in long date format when given in short date format
export const DATE_LONG_DATE_FORMAT = new Map([
    ["LT", "h:mm A"],
    ["LTS", "h:mm:ss A"],
    ["L", "MM/DD/YYYY"],
    ["l", "M/D/YYYY"],
    ["LL", "MMMM Do YYYY"],
    ["ll", "MMM D YYYY"],
    ["LLL", "MMMM Do YYYY LT"],
    ["lll", "MMM D YYYY LT"],
    ["LLLL", "dddd, MMMM Do YYYY LT"],
    ["llll", "ddd, MMM D YYYY LT"],
]);
// Time format strings to append to date formats
const TIME_FORMAT_STRINGS = [", h:mm A", " h:mm A", " h:mmA", " hA"];
export const DATE_PICKER_FORMAT = "D MMM YYYY";
export const DATE_TIME_PICKER_FORMAT = "D MMM YYYY, h:mm A";
export const MONTH_PICKER_FORMAT = "MMMM YYYY";
export const YEAR_PICKER_FORMAT = "YYYY";
/**
 * Returns the base format string for each picker type
 */
function getBaseFormat(picker) {
    switch (picker) {
        case "month":
            return MONTH_PICKER_FORMAT;
        case "year":
            return YEAR_PICKER_FORMAT;
        default:
            return DATE_PICKER_FORMAT;
    }
}
export function getFormat(picker, format, isTimePickerVisible = false) {
    // If custom format is provided
    if (format) {
        // Check if the format already includes time (contains 'h', 'H', 'm', 's', or 'A')
        const hasTimeFormat = /[hHmsaA]/.test(format);
        if (isTimePickerVisible && !hasTimeFormat) {
            return `${format}${TIME_FORMAT_STRINGS[0]}`;
        }
        return format;
    }
    // Map picker type to base format
    const baseFormat = getBaseFormat(picker);
    if (!isTimePickerVisible) {
        return [baseFormat];
    }
    // If time picker is visible, generate time format combinations
    const dateTimeFormat = TIME_FORMAT_STRINGS.map((timeFormat) => `${baseFormat}${timeFormat}`);
    return dateTimeFormat;
}
export const compareTime = (time1, time2, compareFunc) => {
    if (time1.hours() !== time2.hours()) {
        return compareFunc(time1.hours(), time2.hours());
    }
    return compareFunc(time1.minutes(), time2.minutes());
};
//given a value in the week, get the start date of the week if not disabled
export const getStart = (value, minDate) => {
    let start = moment(value).startOf("week");
    if (minDate) {
        start = moment.max([minDate, moment(value).startOf("week")]);
    }
    return start;
};
//given a value in the week, get the end date of the week if not disabled
export const getEnd = (value, maxDate) => {
    let end = moment(value).endOf("week");
    if (maxDate) {
        end = moment.min([maxDate, moment(value).endOf("week")]);
    }
    return end;
};
// Helper function to get the relative day suffix
export const getRelativeSuffix = (date, showDay) => {
    const today = moment();
    const tomorrow = moment().add(1, "day");
    if (!showDay)
        return "";
    if (date.isSame(today, "day"))
        return " (Today)";
    if (date.isSame(tomorrow, "day"))
        return " (Tomorrow)";
    return ` (${date.format("ddd")})`;
};
const setMonthHeader = () => {
    const monthCells = document.querySelectorAll(".date-picker-v2-panel .ant-picker-month-panel .ant-picker-cell .ant-picker-cell-inner");
    for (let i = 0; i < monthCells.length; i++) {
        monthCells[i].innerHTML = monthCells[i].innerHTML.substring(0, 3);
    }
};
export const getFormattedMomentTime = (timeObject) => {
    if (timeObject === null || timeObject === void 0 ? void 0 : timeObject.isValid())
        return timeObject.clone().startOf("day").add({
            hours: timeObject.hours(),
            minutes: timeObject.minutes(),
            seconds: timeObject.seconds(),
            milliseconds: timeObject.milliseconds(),
        });
};
export const getDefaultTime = (value, initialTime, minTime, maxTime) => {
    if (value === null || value === void 0 ? void 0 : value.isValid()) {
        return getFormattedMomentTime(value);
    }
    const isInitialTimeValid = initialTime === null || initialTime === void 0 ? void 0 : initialTime.isValid();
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
export const renderPlaceHolder = (customDefaultString, picker = "date", showTimePicker = false, customFormat, language = "en") => {
    if (customDefaultString === null || customDefaultString === void 0 ? void 0 : customDefaultString.length) {
        return customDefaultString;
    }
    if (picker === "week") {
        const weekStart = moment().clone().startOf("week");
        const weekEnd = moment().clone().endOf("week");
        return `${weekStart.format("D MMM")} - ${weekEnd.format("D MMM YYYY")}`;
    }
    // Use getFormat to get the correct format (which handles custom format + time logic)
    const format = getFormat(picker, customFormat, showTimePicker);
    const formatString = Array.isArray(format) ? format[0] : format;
    return moment(PLACEHOLDER_DATE).locale(language).format(formatString);
};
export const getRangePlaceholderText = (customDefaultString, customFormat, showTimePicker = false, language = "en") => {
    // If customDefaultString is provided, use it for both inputs
    if (customDefaultString && customDefaultString.length > 0) {
        return [customDefaultString, customDefaultString];
    }
    // Default: Show today's date for both inputs
    // Use getFormat to get the correct format (which handles custom format + time logic)
    const format = getFormat("range", customFormat, showTimePicker);
    const formatString = Array.isArray(format) ? format[0] : format;
    const date = moment(PLACEHOLDER_DATE).locale(language).format(formatString);
    return [date, date];
};
//function that runs when panel is opened or closed
export const onOpen = () => {
    setMonthHeader();
    const weekRangePanel = document.querySelector(".ant-picker-week-panel-row-selected");
    const cellsInWeekRange = weekRangePanel === null || weekRangePanel === void 0 ? void 0 : weekRangePanel.querySelectorAll(".ant-picker-cell:not(.ant-picker-cell-disabled)");
    if (cellsInWeekRange) {
        let l = cellsInWeekRange === null || cellsInWeekRange === void 0 ? void 0 : cellsInWeekRange.length;
        const lastEnabledCell = cellsInWeekRange[l - 1];
        const innerCell = lastEnabledCell.querySelector(".ant-picker-cell-inner");
        innerCell === null || innerCell === void 0 ? void 0 : innerCell.setAttribute("style", "color:var(--text-reverse) !important;background:var(--interactive-semantic-info) !important;");
    }
};
//styles to be added on cell hover
export const addHoverStyles = () => {
    var _a, _b, _c;
    const rangePanel = document.querySelectorAll(".date-picker-v2-panel .ant-picker-panel-has-range");
    for (let i = 0; i < rangePanel.length; i++) {
        const cellsInRange = (_a = rangePanel[i]) === null || _a === void 0 ? void 0 : _a.querySelectorAll(".ant-picker-cell-in-range");
        cellsInRange === null || cellsInRange === void 0 ? void 0 : cellsInRange.forEach((cell) => {
            const innercell = cell.querySelector(".ant-picker-cell-inner");
            innercell === null || innercell === void 0 ? void 0 : innercell.setAttribute("style", "background:var(--surface-primary-enabled); color:var(--text-primary)");
        });
        const cellSelected = (_b = rangePanel[i]) === null || _b === void 0 ? void 0 : _b.querySelector(".ant-picker-cell-selected");
        const innerSelectedCell = cellSelected === null || cellSelected === void 0 ? void 0 : cellSelected.querySelector(".ant-picker-cell-inner");
        innerSelectedCell === null || innerSelectedCell === void 0 ? void 0 : innerSelectedCell.setAttribute("style", "background:var(--surface-primary-enabled); color:var(--text-primary)");
    }
    const weekRangePanel = document.querySelector(".date-picker-v2-panel .ant-picker-week-panel-row-selected");
    const cellsInWeekRange = weekRangePanel === null || weekRangePanel === void 0 ? void 0 : weekRangePanel.querySelectorAll(".ant-picker-cell:not(.ant-picker-cell-disabled)");
    cellsInWeekRange === null || cellsInWeekRange === void 0 ? void 0 : cellsInWeekRange.forEach((cell) => {
        const innercell = cell.querySelector(".ant-picker-cell-inner");
        innercell === null || innercell === void 0 ? void 0 : innercell.setAttribute("style", "color:var(--text-primary) !important;background:var(--surface-primary-enabled) !important;");
    });
    const weekRangeHoverPanel = document.querySelector(".ant-picker-week-panel-row:hover");
    // if weekRangeHoverPanel is null, return and stop execution
    if (!weekRangeHoverPanel)
        return;
    // weekRangeHoverPanel is guaranteed to be non-null here due to the check above
    const cellsInWeekRangeHover = weekRangeHoverPanel.querySelectorAll(".ant-picker-cell:not(.ant-picker-cell-disabled)");
    if (cellsInWeekRangeHover.length > 0) {
        let l = cellsInWeekRangeHover.length;
        const lastEnabledCell = cellsInWeekRangeHover[l - 1];
        const firstEnabledCell = cellsInWeekRangeHover[1];
        const lastInnerCell = lastEnabledCell === null || lastEnabledCell === void 0 ? void 0 : lastEnabledCell.querySelector(".ant-picker-cell-inner");
        const firstInnerCell = firstEnabledCell === null || firstEnabledCell === void 0 ? void 0 : firstEnabledCell.querySelector(".ant-picker-cell-inner");
        for (let i = 1; i < l - 1; i++) {
            const innerCell = (_c = cellsInWeekRangeHover[i]) === null || _c === void 0 ? void 0 : _c.querySelector(".ant-picker-cell-inner");
            innerCell === null || innerCell === void 0 ? void 0 : innerCell.setAttribute("style", "color:var(--text-primary);background:var(--surface-primary-selected) !important;");
        }
        lastInnerCell === null || lastInnerCell === void 0 ? void 0 : lastInnerCell.setAttribute("style", "color:var(--text-reverse) !important;background:var(--interactive-semantic-info) !important;");
        firstInnerCell === null || firstInnerCell === void 0 ? void 0 : firstInnerCell.setAttribute("style", "color:var(--text-reverse) !important;background:var(--interactive-semantic-info) !important;");
    }
};
//styles to be removed when mouse leaves the cell
export const removeHoverStyles = () => {
    var _a, _b, _c;
    const rangePanel = document.querySelectorAll(".date-picker-v2-panel .ant-picker-panel-has-range");
    for (let i = 0; i < rangePanel.length; i++) {
        const cellsInRange = (_a = rangePanel[i]) === null || _a === void 0 ? void 0 : _a.querySelectorAll(".ant-picker-cell-in-range");
        const nextOrPreviousMonthCells = (_b = rangePanel[i]) === null || _b === void 0 ? void 0 : _b.querySelectorAll(".ant-picker-cell:not(.ant-picker-cell-in-view)");
        cellsInRange === null || cellsInRange === void 0 ? void 0 : cellsInRange.forEach((cell) => {
            const innercell = cell.querySelector(".ant-picker-cell-inner");
            innercell === null || innercell === void 0 ? void 0 : innercell.removeAttribute("style");
        });
        nextOrPreviousMonthCells.forEach((cell) => {
            const innerCell = cell.querySelector(".ant-picker-cell-inner");
            innerCell === null || innerCell === void 0 ? void 0 : innerCell.removeAttribute("style");
        });
        const cellSelected = (_c = rangePanel[i]) === null || _c === void 0 ? void 0 : _c.querySelector(".ant-picker-cell-selected");
        const innerSelectedCell = cellSelected === null || cellSelected === void 0 ? void 0 : cellSelected.querySelector(".ant-picker-cell-inner");
        innerSelectedCell === null || innerSelectedCell === void 0 ? void 0 : innerSelectedCell.removeAttribute("style");
    }
    const weekRangePanel = document.querySelectorAll(".date-picker-v2-panel .ant-picker-week-panel-row");
    weekRangePanel === null || weekRangePanel === void 0 ? void 0 : weekRangePanel.forEach((row) => {
        const cellsInWeekRange = row === null || row === void 0 ? void 0 : row.querySelectorAll(".ant-picker-cell");
        cellsInWeekRange === null || cellsInWeekRange === void 0 ? void 0 : cellsInWeekRange.forEach((cell) => {
            const innercell = cell.querySelector(".ant-picker-cell-inner");
            innercell === null || innercell === void 0 ? void 0 : innercell.removeAttribute("style");
        });
    });
    document
        .querySelectorAll(".date-picker-v2-panel-single-trigger .ant-picker-cell-in-view:not(.ant-picker-cell-in-range) .ant-picker-cell-inner")
        .forEach((cell) => cell.removeAttribute("style"));
    onOpen();
};
//handling hover on any cell
export const handleHover = () => {
    const rows = document.querySelectorAll(".date-picker-v2-panel tr");
    rows.forEach((row) => {
        row.addEventListener("mouseover", addHoverStyles);
        row.addEventListener("mouseleave", removeHoverStyles);
    });
};
const calculateDaysSelected = (range) => {
    const { start, end } = range;
    if (!start || !end)
        return 0;
    return end.diff(start, "days") + 1;
};
const formatDaysText = (count) => {
    return `${count} ${count === 1 ? "day" : "days"} selected`;
};
export const renderSelectedDaysFooter = (range) => {
    const rangeInfo = {
        start: range.start,
        end: range.end,
    };
    const daysSelected = calculateDaysSelected(rangeInfo);
    const daysText = formatDaysText(daysSelected);
    const containerClasses = cx("flex justify-start items-center", "py-3.5 px-4 h-11", "bg-surface-primary-enabled");
    const textClasses = cx("text-label text-secondary");
    return (React.createElement("div", { className: containerClasses },
        React.createElement("span", { className: textClasses }, daysText)));
};
//# sourceMappingURL=Utils.js.map
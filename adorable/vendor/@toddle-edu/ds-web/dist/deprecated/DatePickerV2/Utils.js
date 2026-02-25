import moment from "moment";
import React from "react";
import { ChevronRightOutlined, ChevronLeftOutlined, } from "@toddle-edu/ds-icons";
export const PLACEHOLDER_DATE = "2027-01-01";
export const PrevIcon = () => {
    return React.createElement(ChevronLeftOutlined, { variant: "subtle", size: "xxx-small" });
};
export const NextIcon = () => {
    return React.createElement(ChevronRightOutlined, { variant: "subtle", size: "xxx-small" });
};
//Map to get the placeholder text in long date format when given in short date format
export const dateLongDateFormat = new Map([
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
export const TIME_PICKER_FORMATS = [
    ", h:mm A",
    " , h:mm A",
    " h:mm A",
    ", h:mmA",
    " , h:mmA",
    " h:mmA",
    " h A",
    " hA",
    " h:A",
];
export const getFormat = (picker, defaultFormat) => {
    let format = defaultFormat;
    if (format)
        return format;
    switch (picker) {
        case "date": {
            format = "D MMM YYYY";
            break;
        }
        case "month": {
            format = "MM/YYYY";
            break;
        }
        case "year": {
            format = "YYYY";
        }
    }
    return format;
};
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
const setMonthHeader = () => {
    const monthCells = document.querySelectorAll(".ant-picker-month-panel .ant-picker-cell .ant-picker-cell-inner");
    for (let i = 0; i < monthCells.length; i++) {
        monthCells[i].innerHTML = monthCells[i].innerHTML.substring(0, 3);
    }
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
        innerCell === null || innerCell === void 0 ? void 0 : innerCell.setAttribute("style", "color:white !important;background:black !important;");
    }
};
//styles to be added on cell hover
export const addHoverStyles = (e) => {
    var _a, _b;
    const rangePanel = document.querySelectorAll(".ant-picker-panel-has-range");
    for (let i = 0; i < rangePanel.length; i++) {
        const cellsInRange = (_a = rangePanel[i]) === null || _a === void 0 ? void 0 : _a.querySelectorAll(".ant-picker-cell-in-range");
        cellsInRange === null || cellsInRange === void 0 ? void 0 : cellsInRange.forEach((cell) => {
            const innercell = cell.querySelector(".ant-picker-cell-inner");
            innercell === null || innercell === void 0 ? void 0 : innercell.setAttribute("style", "background:transparent;");
        });
        const cellSelected = (_b = rangePanel[i]) === null || _b === void 0 ? void 0 : _b.querySelector(".ant-picker-cell-selected");
        const innerSelectedCell = cellSelected === null || cellSelected === void 0 ? void 0 : cellSelected.querySelector(".ant-picker-cell-inner");
        innerSelectedCell === null || innerSelectedCell === void 0 ? void 0 : innerSelectedCell.setAttribute("style", "background:transparent;color:black");
    }
    const weekRangePanel = document.querySelector(".ant-picker-week-panel-row-selected");
    const cellsInWeekRange = weekRangePanel === null || weekRangePanel === void 0 ? void 0 : weekRangePanel.querySelectorAll(".ant-picker-cell:not(.ant-picker-cell-disabled)");
    cellsInWeekRange === null || cellsInWeekRange === void 0 ? void 0 : cellsInWeekRange.forEach((cell) => {
        const innercell = cell.querySelector(".ant-picker-cell-inner");
        innercell === null || innercell === void 0 ? void 0 : innercell.setAttribute("style", "color:black !important;background:transparent !important;");
    });
    const weekRangeHoverPanel = document.querySelector(".ant-picker-week-panel-row:hover");
    // if weekRangeHoverPanel is null, return and stop execution
    if (!weekRangeHoverPanel)
        return;
    // using ! to tell typescript that weekRangeHoverPanel is not null
    // as we have already checked for null above
    const cellsInWeekRangeHover = weekRangeHoverPanel.querySelectorAll(".ant-picker-cell:not(.ant-picker-cell-disabled)");
    if (cellsInWeekRangeHover.length > 0) {
        let l = cellsInWeekRangeHover.length;
        const lastEnabledCell = cellsInWeekRangeHover[l - 1];
        const firstEnabledCell = cellsInWeekRangeHover[1];
        const lastInnerCell = lastEnabledCell === null || lastEnabledCell === void 0 ? void 0 : lastEnabledCell.querySelector(".ant-picker-cell-inner");
        const firstInnerCell = firstEnabledCell === null || firstEnabledCell === void 0 ? void 0 : firstEnabledCell.querySelector(".ant-picker-cell-inner");
        for (let i = 1; i < l - 1; i++) {
            let innerCell = cellsInWeekRangeHover[i].querySelector(".ant-picker-cell-inner");
            innerCell === null || innerCell === void 0 ? void 0 : innerCell.setAttribute("style", "color:#222222;background:#f2f2f2 !important;");
        }
        lastInnerCell === null || lastInnerCell === void 0 ? void 0 : lastInnerCell.setAttribute("style", "color:white;background:black !important;");
        firstInnerCell === null || firstInnerCell === void 0 ? void 0 : firstInnerCell.setAttribute("style", "color:white;background:black !important;");
    }
};
//styles to be removed when mouse leaves the cell
export const removeHoverStyles = () => {
    var _a, _b, _c;
    const rangePanel = document.querySelectorAll(".ant-picker-panel-has-range");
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
    const weekRangePanel = document.querySelectorAll(".ant-picker-week-panel-row");
    weekRangePanel === null || weekRangePanel === void 0 ? void 0 : weekRangePanel.forEach((row) => {
        const cellsInWeekRange = row === null || row === void 0 ? void 0 : row.querySelectorAll(".ant-picker-cell");
        cellsInWeekRange === null || cellsInWeekRange === void 0 ? void 0 : cellsInWeekRange.forEach((cell) => {
            const innercell = cell.querySelector(".ant-picker-cell-inner");
            innercell === null || innercell === void 0 ? void 0 : innercell.removeAttribute("style");
        });
    });
    onOpen();
};
//handling hover on any cell
export const handleHover = () => {
    const rows = document.querySelectorAll("tr");
    rows.forEach((row) => {
        row.addEventListener("mouseover", addHoverStyles);
        row.addEventListener("mouseleave", removeHoverStyles);
    });
};
//# sourceMappingURL=Utils.js.map
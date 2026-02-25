import React, { useRef, useEffect, useState } from "react";
import cx from "classnames";
import { HeaderFilter } from "./TableHeaderFilter";
import { Tooltip } from "../../deprecated/Tooltip";
import _ from "lodash";
import { getTestId } from "../../Utils/commonHelpers";
import { EyeHiddenOutlined, EyeOutlined } from "@toddle-edu/ds-icons";
import { IconButton } from "../../deprecated/Button";
import { SORT_TYPES } from "./commonHelpers";
export const TableCell = (props) => {
    var _a, _b, _c, _d;
    const { cellData, header, isHeaderCell = false, isGrouped = false, stickyColumns = [], headerTheme, testId, } = props;
    const { isMasked } = header;
    const dataRef = useRef(null);
    const subTextRef = useRef(null);
    const [showTooltip, setShowTooltip] = useState(false);
    const [showTooltipSubText, setShowTooltipSubText] = useState(false);
    const [maskedContentVisibility, setMaskedContentVisibility] = useState(false);
    useEffect(() => {
        if (typeof cellData.value === "string" && dataRef && dataRef.current) {
            const dataElement = dataRef === null || dataRef === void 0 ? void 0 : dataRef.current;
            if (dataElement.scrollWidth > (dataElement === null || dataElement === void 0 ? void 0 : dataElement.offsetWidth)) {
                setShowTooltip(true);
            }
        }
        if (typeof cellData.subText === "string" &&
            subTextRef &&
            subTextRef.current) {
            const dataElement = subTextRef === null || subTextRef === void 0 ? void 0 : subTextRef.current;
            if (dataElement.scrollWidth > (dataElement === null || dataElement === void 0 ? void 0 : dataElement.offsetWidth)) {
                setShowTooltipSubText(true);
            }
        }
    }, [cellData.value, cellData.subText]);
    const isGroupedHeaderCell = isHeaderCell && header.colSpan && header.colSpan > 1;
    const cellContainer = cx("whitespace-nowrap", {
        "translate-x-2.5": isMasked && !isHeaderCell && header.alignment === "center",
        // "justify-between": isHeaderCell,
        flex: !isGrouped,
        "items-center": isHeaderCell || cellData.prefix || isMasked,
        // horizontal alignment classes for header and non-grouped body cells
        "text-left": (!header.alignment || header.alignment === "left") && !isGrouped,
        "justify-center text-center": header.alignment === "center" && !isGrouped,
        "justify-end text-right": header.alignment === "right" && !isGrouped,
        // horizontal alignment classes for grouped header cells
        "justify-center": isGroupedHeaderCell &&
            (!header.alignment || header.alignment === "center"),
        "justify-end": isGroupedHeaderCell && header.alignment === "right",
    });
    const textFontClass = cx("truncate", {
        "inline sticky": isGrouped && header.key !== "row_prefix",
    });
    const subTextClasses = cx("text-body-s truncate text-secondary ");
    const textFontStyles = isGrouped && header.key !== "row_prefix"
        ? stickyColumns.length > 0 && stickyColumns[0].key === "row_prefix"
            ? {
                left: stickyColumns[0].width + 16,
            }
            : { left: 16 }
        : {};
    const tooltip = (React.createElement("div", { className: "max-h-48 -mx-2.5 px-2.5", style: {
            maxWidth: (_a = cellData.valueTooltipMaxWidth) !== null && _a !== void 0 ? _a : 280,
            whiteSpace: "pre-wrap",
        } }, cellData.value));
    const tooltipSubText = (React.createElement("div", { className: "max-h-48 -mx-2.5 px-2.5", style: {
            maxWidth: (_b = cellData.subTextTooltipMaxWidth) !== null && _b !== void 0 ? _b : 280,
            whiteSpace: "pre-wrap",
        } }, cellData.subText));
    const isCellMasked = isMasked && !isHeaderCell && !isGrouped;
    const maskedContentToggleButton = (React.createElement(React.Fragment, null,
        React.createElement(IconButton, { dsVersion: "2.0", size: "x-small", icon: !maskedContentVisibility ? React.createElement(EyeHiddenOutlined, null) : React.createElement(EyeOutlined, null), variant: "neutral", type: "plain", onClick: (event) => {
                event.stopPropagation();
                setMaskedContentVisibility(!maskedContentVisibility);
            }, "aria-label": maskedContentVisibility ? "Hide masked value" : "Show masked value", "aria-pressed": maskedContentVisibility, className: "opacity-0 group-hover/tableCell:opacity-100 group-focus-within/tableCell:opacity-100" }),
        React.createElement("span", { className: "sr-only", "aria-live": "polite", "aria-atomic": "true" }, maskedContentVisibility ? "Content revealed" : "Content masked")));
    const renderCellContent = () => {
        return (React.createElement(Tooltip, { dsVersion: "2.0", visible: showTooltip, tooltip: tooltip, destroyTooltipOnScroll: header.isSticky, overlayInnerStyle: { overflowY: "auto", overflowX: "hidden" }, getTooltipContainer: (el) => el },
            React.createElement("div", { ref: dataRef, className: textFontClass, style: textFontStyles, dir: "auto" }, cellData.value)));
    };
    const cellValue = () => {
        var _a, _b;
        if (isCellMasked && !maskedContentVisibility)
            return React.createElement("span", { "aria-label": "Masked value" }, "\uFE61\uFE61\uFE61\uFE61\uFE61\uFE61");
        else if (React.isValidElement(cellData.value))
            return cellData.value;
        else
            return (React.createElement("div", { style: !isGrouped ? { minWidth: "0" } : {} },
                cellData.titleSuffix ? (React.createElement("div", { className: cx("flex items-center gap-1", {
                        "w-full": !isGrouped && !((_b = (_a = header.style) === null || _a === void 0 ? void 0 : _a.width) === null || _b === void 0 ? void 0 : _b.toString().includes("%")),
                    }) },
                    renderCellContent(),
                    cellData.titleSuffix)) : (renderCellContent()),
                cellData.subText && (React.createElement(Tooltip, { dsVersion: "2.0", visible: showTooltipSubText, tooltip: tooltipSubText, destroyTooltipOnScroll: header.isSticky, getTooltipContainer: (el) => {
                        return el;
                    }, overlayInnerStyle: { overflowY: "auto", overflowX: "hidden" } },
                    React.createElement("div", { ref: subTextRef, className: subTextClasses, dir: "auto" }, cellData.subText)))));
    };
    return (React.createElement("div", { className: cellContainer, style: !isGrouped && !((_d = (_c = header.style) === null || _c === void 0 ? void 0 : _c.width) === null || _d === void 0 ? void 0 : _d.toString().includes("%"))
            ? { width: "inherit" }
            : {}, "aria-label": cellData["aria-label"] },
        cellData.prefix && React.createElement("div", { className: "flex mr-2" }, cellData.prefix),
        cellValue(),
        isCellMasked && maskedContentToggleButton,
        isHeaderCell && _.includes(SORT_TYPES, header.sortType) && (React.createElement("div", { className: cx("ml-1", {
                "w-1 h-1 opacity-0 group-hover/tableCell:w-auto group-hover/tableCell:h-auto group-hover/tableCell:opacity-100 group-focus-within/tableCell:w-auto group-focus-within/tableCell:h-auto group-focus-within/tableCell:opacity-100": header.showFilterOnHover,
            }) },
            React.createElement(HeaderFilter, Object.assign({}, props, { testId: getTestId({ testId, appendText: "table" }) }))))));
};
//# sourceMappingURL=TableCell.js.map
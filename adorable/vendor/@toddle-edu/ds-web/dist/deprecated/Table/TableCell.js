import React, { useEffect, useRef, useState } from "react";
import cx from "classnames";
import { sortTypes, } from "./Table";
import { HeaderFilter } from "./TableHeaderFilter";
import { Tooltip } from "../Tooltip";
import _ from "lodash";
import { getTestId } from "../../Utils/commonHelpers";
import { IconButton } from "../Button";
import { EyeHiddenOutlined, EyeOutlined } from "@toddle-edu/ds-icons";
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
    const cellContainer = cx("flex whitespace-nowrap", {
        "translate-x-3.5": isMasked && !isHeaderCell && header.alignment === "center",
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
    const subTextClasses = cx("text-body-3 truncate", headerTheme !== "dark" ? "text-textSubtle" : "text-textOnDefault");
    const textFontStyles = isGrouped && header.key !== "row_prefix"
        ? stickyColumns.length > 0 && stickyColumns[0].key === "row_prefix"
            ? {
                left: stickyColumns[0].width + 16,
            }
            : { left: 16 }
        : {};
    const tooltip = (React.createElement("div", { className: "max-h-48 -mx-2.5 px-2.5 overflow-y-auto", style: {
            maxWidth: (_a = cellData.valueTooltipMaxWidth) !== null && _a !== void 0 ? _a : 280,
            whiteSpace: "pre-wrap",
        } }, cellData.value));
    const tooltipSubText = (React.createElement("div", { className: "max-h-48 -mx-2.5 px-2.5 overflow-y-auto", style: {
            maxWidth: (_b = cellData.subTextTooltipMaxWidth) !== null && _b !== void 0 ? _b : 280,
            whiteSpace: "pre-wrap",
        } }, cellData.subText));
    const isCellMasked = isMasked && !isHeaderCell && !isGrouped;
    const maskedContentToggleButton = (React.createElement(IconButton, { size: "x-small", icon: !maskedContentVisibility ? React.createElement(EyeHiddenOutlined, null) : React.createElement(EyeOutlined, null), variant: "plain", onClick: (event) => {
            event.stopPropagation();
            setMaskedContentVisibility(!maskedContentVisibility);
        }, className: "ml-1 invisible group-hover/tableCell:visible" }));
    const cellValue = () => {
        if (isCellMasked && !maskedContentVisibility)
            return React.createElement(React.Fragment, null, "\uFE61\uFE61\uFE61\uFE61\uFE61\uFE61");
        else if (React.isValidElement(cellData.value))
            return cellData.value;
        else
            return (React.createElement("div", { style: !isGrouped ? { minWidth: "0" } : {} },
                React.createElement(Tooltip, { visible: showTooltip, tooltip: tooltip, destroyTooltipOnScroll: header.isSticky, getTooltipContainer: (el) => {
                        return el;
                    } },
                    React.createElement("div", { ref: dataRef, className: textFontClass, style: textFontStyles, dir: "auto" }, cellData.value)),
                cellData.subText && (React.createElement(Tooltip, { visible: showTooltipSubText, tooltip: tooltipSubText, destroyTooltipOnScroll: header.isSticky, getTooltipContainer: (el) => {
                        return el;
                    } },
                    React.createElement("div", { ref: subTextRef, className: subTextClasses, dir: "auto" }, cellData.subText)))));
    };
    return (React.createElement("div", { className: cellContainer, style: !isGrouped && !((_d = (_c = header.style) === null || _c === void 0 ? void 0 : _c.width) === null || _d === void 0 ? void 0 : _d.toString().includes("%"))
            ? { width: "inherit" }
            : {} },
        cellData.prefix && React.createElement("div", { className: "mr-2" }, cellData.prefix),
        cellValue(),
        isCellMasked && maskedContentToggleButton,
        isHeaderCell && _.includes(sortTypes, header.sortType) && (React.createElement("div", { className: cx("ml-1", {
                "hidden group-hover/tableCell:flex": header.showFilterOnHover,
            }) },
            React.createElement(HeaderFilter, Object.assign({}, props, { testId: getTestId({ testId, appendText: "table" }) }))))));
};
//# sourceMappingURL=TableCell.js.map
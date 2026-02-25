import React, { useEffect, useRef, useState } from "react";
import cx from "classnames";
import { sortTypes } from "./Table";
import { HeaderFilter } from "./TableHeaderFilter";
import { Tooltip } from "../Tooltip";
import { ConditionalWrapper } from "../../Utils/commonHelpers";
import _ from "lodash";
export const TableCell = (props) => {
    const { cellData, header, isHeaderCell = false, isGrouped = false, stickyColumns = [], } = props;
    const dataRef = useRef(null);
    const [showTooltip, setShowTooltip] = useState(false);
    useEffect(() => {
        if (typeof cellData.value === "string" && dataRef && dataRef.current) {
            const dataElement = dataRef === null || dataRef === void 0 ? void 0 : dataRef.current;
            if (dataElement.scrollWidth > (dataElement === null || dataElement === void 0 ? void 0 : dataElement.offsetWidth)) {
                setShowTooltip(true);
            }
        }
    }, [cellData.value]);
    const cellContainer = cx("whitespace-nowrap", {
        "flex items-center": isHeaderCell || cellData.prefix,
        "flex justify-center": header.alignment === "center",
        "flex justify-end": header.alignment === "right",
    });
    const textFontClass = cx("truncate", {
        "inline sticky": isGrouped && header.key !== "row_prefix",
    });
    const textFontStyles = isGrouped && header.key !== "row_prefix"
        ? stickyColumns.length > 0 && stickyColumns[0].key === "row_prefix"
            ? {
                left: stickyColumns[0].width + 16,
            }
            : { left: 16 }
        : {};
    const tooltip = (React.createElement("div", { className: "max-h-48 -mx-2.5 px-2.5 overflow-y-auto", style: { maxWidth: 280 } }, cellData.value));
    const cellValue = (React.createElement(React.Fragment, null,
        React.isValidElement(cellData.value) ? (cellData.value) : (React.createElement(ConditionalWrapper, { condition: showTooltip, wrapper: (children) => (React.createElement(Tooltip, { tooltip: tooltip }, children)) },
            React.createElement("div", { ref: dataRef, className: textFontClass, style: textFontStyles }, cellData.value))),
        cellData.subText && (React.createElement("p", { className: "text-body-3 text-textSubtle" }, cellData.subText))));
    return (React.createElement("div", { className: cellContainer, style: { width: "inherit" } },
        cellData.prefix && React.createElement("div", { className: "mr-2" }, cellData.prefix),
        cellValue,
        isHeaderCell && _.includes(sortTypes, header.sortType) && (React.createElement("div", { className: "ml-1" },
            React.createElement(HeaderFilter, Object.assign({}, props))))));
};
//# sourceMappingURL=TableCell.js.map
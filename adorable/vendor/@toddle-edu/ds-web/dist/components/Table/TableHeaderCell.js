import _, { noop } from "lodash";
import cx from "classnames";
import React, { useContext, useEffect, useRef } from "react";
import { TableContext } from "./context/TableContext";
import { getColumnOffset, HeaderCellBackgroundVariantStyleMap, HeaderCellBorderVariantStyleMap, SortDirectionMap, } from "./commonHelpers";
import { TableCell } from "./TableCell";
export const TableHeaderCell = (props) => {
    var _a, _b;
    const { headerTheme = "light", header, data = [], headers, stickyColumns = [], setStickyColumns = noop, hiddenColumns = [], selectAllDropdownOptions = [], stickyColumnWidths = [], activeDropdownKey, setActiveDropdownKey = noop, showBorder, isSubheader = false, filterConfig = [], testId, } = props;
    const cellRef = useRef(null);
    const { userHeaders } = useContext(TableContext);
    const handleResize = () => {
        if (header.isSticky && cellRef.current) {
            const index = _.findIndex(stickyColumnWidths, {
                key: header.key,
            });
            if (index > -1) {
                stickyColumnWidths[index].width = Number(cellRef.current.getBoundingClientRect().width.toFixed(2));
            }
            else {
                stickyColumnWidths.push({
                    key: header.key,
                    width: Number(cellRef.current.getBoundingClientRect().width.toFixed(2)),
                    level: header.level,
                });
            }
            const headerKeys = headers.map((header) => header.key);
            setStickyColumns(stickyColumnWidths.filter((col) => col.key && headerKeys.includes(col.key)));
        }
    };
    useEffect(() => {
        window.addEventListener("resize", handleResize);
        handleResize();
        return () => window.removeEventListener("resize", handleResize);
    }, [data, userHeaders]);
    const cellContainerClasses = cx(header.key === "checkbox"
        ? {
            "px-2": !(selectAllDropdownOptions && selectAllDropdownOptions.length > 0),
        }
        : header.key === "row_prefix"
            ? "px-3 w-5"
            : "px-3", header.key !== "row_prefix"
        ? cx("border-b-1", HeaderCellBackgroundVariantStyleMap[headerTheme], HeaderCellBorderVariantStyleMap[headerTheme], showBorder ? "border-r-1" : "")
        : "bg-surface-primary-enabled", header.parent === "root" && header.key !== "row_prefix" && showBorder
        ? "border-t-1"
        : "", {
        "border-l-1": showBorder &&
            (headers[0].key === "row_prefix"
                ? header.key === headers[1].key
                : header.key === headers[0].key),
    });
    const headerClasses = cx("h-11 text-label", {
        sticky: header.isSticky,
        "group/tableCell": header.showFilterOnHover,
    });
    const getHeaderCellStyles = () => {
        // Sticky Headers fix with configuring columns -
        // Issue - correct widths not being updated in the stickyColumns array.
        // Fix - TableHeaderCell is rendered in sequential manner. Update the width for the header in this function for the header this function is being executed for. Left is calculated based on previous sticky HeaderCells width. As the HeaderCells are updated in sequential manner so widths for all the cells previous to the current cell has already been updated.
        stickyColumns.forEach((col) => {
            var _a;
            if (col.key === header.key) {
                col.width = Number((_a = cellRef.current) === null || _a === void 0 ? void 0 : _a.getBoundingClientRect().width.toFixed(2));
            }
        });
        // ------------------------------------------------------------
        let styles = {};
        const stickyColumnKeys = stickyColumns.filter((column) => column.key === header.key);
        if (stickyColumnKeys && stickyColumnKeys.length > 0) {
            styles = {
                left: getColumnOffset(stickyColumns, header, headers),
                zIndex: 240 - (header.level ? header.level : 0),
            };
        }
        return Object.assign(Object.assign({}, styles), header.style);
    };
    const getAriaSortValue = (header, filterConfig) => {
        const filter = filterConfig === null || filterConfig === void 0 ? void 0 : filterConfig.find((f) => f.entity === header.entity);
        if ((filter === null || filter === void 0 ? void 0 : filter.direction) && filter.direction in SortDirectionMap) {
            return SortDirectionMap[filter.direction];
        }
        return "none";
    };
    return !_.includes(hiddenColumns, header.key) ? (React.createElement("th", { ref: cellRef, key: header.key, className: cx(headerClasses, cellContainerClasses), style: getHeaderCellStyles(), colSpan: (_a = header === null || header === void 0 ? void 0 : header.colSpan) !== null && _a !== void 0 ? _a : 1, rowSpan: (_b = header === null || header === void 0 ? void 0 : header.rowSpan) !== null && _b !== void 0 ? _b : 1, "aria-sort": getAriaSortValue(header, filterConfig) },
        React.createElement(TableCell, Object.assign({}, props, { header: header, cellData: header, isHeaderCell: true, activeDropdownKey: activeDropdownKey, setActiveDropdownKey: setActiveDropdownKey, testId: testId })))) : (React.createElement(React.Fragment, null));
};
//# sourceMappingURL=TableHeaderCell.js.map
import React, { useMemo } from "react";
import cx from "classnames";
import { TableCell } from "./TableCell";
import { Checkbox } from "../Checkbox";
import { getColumnOffset, leafHeaders } from "./commonHelpers";
import { getTestId, noop } from "../../Utils/commonHelpers";
import _ from "lodash";
export const TableBody = (props) => {
    const { headers = [], data = [], stickyColumns = [], size = "large", onRowClick = noop, rowsSelected = [], onCheckboxClick = noop, hiddenColumns = [], showBorder, tableId, testId, showRowBackgroundOnHover = true, } = props;
    let isGroupedRows = false;
    const isCheckboxPresent = stickyColumns.filter((col) => col.key === "checkbox").length > 0;
    const updatedHeaders = useMemo(() => {
        let updated = [];
        // updatedHeaders -> array consisting of the leaf nodes or the headers for which
        // header.children.length===0
        // Data is available for these only.
        headers.forEach((header) => {
            if (header.parent === "root" &&
                header.children &&
                header.children.length === 0) {
                updated.push(header);
            }
            else if (header.parent === "root") {
                const leafNodes = leafHeaders(headers, header);
                updated = [...updated, ...leafNodes];
            }
        });
        return updated;
    }, [headers]);
    const hasRowSpan = useMemo(() => {
        return (data.filter((obj) => _.some(obj.rowData, (cell) => cell.rowSpan && cell.rowSpan > 1)).length > 0);
    }, [data]);
    const getTableRowClasses = (obj) => {
        return cx(obj.isDisabled ? "text-textDisabled" : "text-textDefault", {
            archived: obj.isArchived,
            "group/row hover:archived-hover hover:bg-surfaceDefault": showRowBackgroundOnHover && !hasRowSpan,
        });
    };
    return (React.createElement("tbody", { className: "relative" }, data.map((obj, index) => {
        const row = obj.rowData;
        if (obj.isGrouped === true) {
            isGroupedRows = true;
        }
        return (React.createElement("tr", { className: getTableRowClasses(obj), key: obj.id }, updatedHeaders.map((header) => {
            var _a, _b;
            let cellData;
            if (header.key === "checkbox" && !obj.isGrouped) {
                cellData = {
                    key: header.key,
                    value: (React.createElement(Checkbox, { disabled: obj.isCheckboxDisabled, isChecked: _.includes(rowsSelected, obj.id), onChange: (e) => onCheckboxClick(obj.id, e), shouldStopPropagation: true, borderVariant: "subtle", testId: getTestId({
                            testId,
                            appendText: "table-row-" + obj.id,
                        }) })),
                };
            }
            else {
                cellData = row.filter((cell) => header.key === cell.key)[0];
            }
            const isRowClickable = !(onRowClick === noop ||
                header.key === "row_prefix" ||
                obj.isDisabled ||
                obj.isGrouped ||
                obj.disableRowClick);
            const cellSizeClasses = () => {
                if (obj.isGrouped)
                    return size === "large"
                        ? "h-12 text-label-3"
                        : "h-11 text-label-4";
                return size === "large"
                    ? "h-13 text-body-1"
                    : "h-12 text-body-2";
            };
            const cellContainerClasses = cx("group/tableCell border-borderSubtle", header.key === "checkbox"
                ? "px-4 w-5"
                : header.key === "row_prefix"
                    ? "px-3 w-5 bg-surfaceWhite"
                    : "px-4", cellSizeClasses(), {
                "pl-10": !isCheckboxPresent &&
                    !obj.isGrouped &&
                    isGroupedRows &&
                    (headers[0].key === "row_prefix"
                        ? header.key === headers[1].key
                        : header.key === headers[0].key),
                "pt-4 align-top": (cellData === null || cellData === void 0 ? void 0 : cellData.rowSpan) && (cellData === null || cellData === void 0 ? void 0 : cellData.rowSpan) > 1,
                sticky: (!obj.isGrouped && header.isSticky) ||
                    (obj.isGrouped && header.key === "row_prefix"),
                "cursor-pointer": isRowClickable,
                // cell borders
                "border-b-1": header.key !== "row_prefix" &&
                    (showBorder || index !== data.length - 1),
                "border-l-1": showBorder &&
                    ((headers[0].key === "row_prefix"
                        ? header.key === headers[1].key
                        : header.key === headers[0].key) ||
                        (obj.isGrouped && header.key !== "row_prefix")),
                "border-r-1": showBorder && header.key !== "row_prefix",
                // cell backgrounds
                "archived group-hover/row:archived-hover bg-surfaceWhite group-hover/row:bg-surfaceDefault": obj.isArchived &&
                    header.isSticky &&
                    header.key !== "row_prefix",
                "bg-surfaceWhite group-hover/row:bg-surfaceHover": !obj.isArchived &&
                    !obj.isGrouped &&
                    header.key !== "row_prefix",
                "bg-surfaceSubtle": !obj.isArchived &&
                    obj.isGrouped &&
                    header.key !== "row_prefix",
            });
            if (cellData && !_.includes(hiddenColumns, header.key))
                return (React.createElement("td", { key: header.key, colSpan: (_a = cellData === null || cellData === void 0 ? void 0 : cellData.colSpan) !== null && _a !== void 0 ? _a : 1, rowSpan: (_b = cellData === null || cellData === void 0 ? void 0 : cellData.rowSpan) !== null && _b !== void 0 ? _b : 1, className: cellContainerClasses, onClick: () => isRowClickable && onRowClick(obj.id), "data-test-id": getTestId({
                        testId,
                        appendText: "table-row-" + obj.id,
                    }), style: header.isSticky
                        ? Object.assign(Object.assign({ left: getColumnOffset(stickyColumns, header, headers), zIndex: 220 }, header.style), cellData.style) : Object.assign(Object.assign({}, header.style), cellData.style) }, cellData && (React.createElement(TableCell, { cellData: cellData, header: header, isGrouped: obj.isGrouped, stickyColumns: stickyColumns, tableId: tableId }))));
        })));
    })));
};
//# sourceMappingURL=TableBody.js.map
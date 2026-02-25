import React from "react";
import cx from "classnames";
import { TableCell } from "./TableCell";
import { Checkbox } from "../Checkbox";
import { getColumnOffset } from "./commonHelpers";
import { noop } from "../../Utils/commonHelpers";
import _ from "lodash";
export const TableBody = (props) => {
    const { headers = [], data = [], stickyColumns = [], filterConfig = [], onRowClick = noop, rowsSelected = [], onCheckboxClick = noop, hiddenColumns = [], } = props;
    const tableRowContainer = "group/row";
    return (React.createElement("tbody", { className: "relative" }, data.map((obj) => {
        const row = obj.rowData;
        return (React.createElement("tr", { className: cx(tableRowContainer, obj.isDisabled
                ? "text-textDisabled"
                : obj.isGrouped
                    ? "text-textSubtle"
                    : "text-textDefault", obj.isArchived ? "archived hover:archived-hover" : ""), key: obj.id }, headers.map((header) => {
            var _a;
            let cellData;
            if (header.key === "checkbox" && !obj.isGrouped) {
                cellData = {
                    key: header.key,
                    value: (React.createElement(Checkbox, { isChecked: _.includes(rowsSelected, obj.id), onChange: (e) => onCheckboxClick(obj.id, e), shouldStopPropagation: true })),
                };
            }
            else {
                cellData = row.filter((cell) => header.key === cell.key)[0];
            }
            const cellContainerClass = cx(!obj.isGrouped
                ? "h-13 text-body-1 border-borderSubtle"
                : "h-12 text-label-3 border-borderDefault", header.key === "checkbox"
                ? "px-4 w-5"
                : header.key === "row_prefix"
                    ? "px-3 w-5 bg-surfaceWhite"
                    : "px-4", {
                sticky: (!obj.isGrouped && header.isSticky) ||
                    (obj.isGrouped && header.key === "row_prefix"),
                "cursor-pointer": onRowClick !== noop &&
                    header.key !== "row_prefix" &&
                    !obj.isDisabled &&
                    !obj.isGrouped,
                "border-b-1": header.key !== "row_prefix",
                "archived group-hover/row:archived-hover bg-surfaceWhite": header.isSticky &&
                    obj.isArchived &&
                    header.key !== "row_prefix",
                "bg-surfaceWhite group-hover/row:bg-surfaceHover": !obj.isArchived &&
                    !obj.isGrouped &&
                    header.key !== "row_prefix",
                "bg-surfaceSubtle": !obj.isArchived &&
                    obj.isGrouped &&
                    header.key !== "row_prefix",
                "bg-surfaceSubtle group-hover/row:bg-surfaceSubtle": _.includes(_.map(filterConfig, (filter) => filter.entity), header.entity),
                "archived group-hover/row:archived-hover": obj.isArchived &&
                    _.includes(_.map(filterConfig, (filter) => filter.entity), header.entity),
            });
            if (cellData && !_.includes(hiddenColumns, header.key))
                return (React.createElement("td", { key: header.key, colSpan: (_a = cellData === null || cellData === void 0 ? void 0 : cellData.colSpan) !== null && _a !== void 0 ? _a : 1, className: cellContainerClass, onClick: () => !(header.key === "row_prefix" ||
                        obj.isDisabled ||
                        obj.isGrouped) && onRowClick(obj.id), style: header.isSticky
                        ? Object.assign({ left: getColumnOffset(stickyColumns, header), zIndex: 220 }, header.style) : Object.assign({}, header.style) }, cellData && (React.createElement(TableCell, { cellData: cellData, header: header, isGrouped: obj.isGrouped, stickyColumns: stickyColumns }))));
        })));
    })));
};
//# sourceMappingURL=TableBody.js.map
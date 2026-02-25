import React, { useMemo } from "react";
import cx from "classnames";
import { TableCell } from "./TableCell";
import { Checkbox } from "../../deprecated/Checkbox";
import { getColumnOffset, leafHeaders } from "./commonHelpers";
import { getTestId, noop } from "../../Utils/commonHelpers";
import _ from "lodash";
export const TableBody = (props) => {
    const { headers = [], data = [], stickyColumns = [], onRowClick = noop, rowsSelected = [], onCheckboxClick = noop, hiddenColumns = [], showBorder, tableId, testId, showRowBackgroundOnHover = true, showLastRowBorder = false, selectAllDropdownOptions, checkboxCellStyles = {}, } = props;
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
        const isRowSelected = _.includes(rowsSelected, obj.id);
        const shouldShowRowHoverEffect = showRowBackgroundOnHover && !hasRowSpan && !isRowSelected;
        return cx("group/focusRow outline-none", obj.isDisabled ? "text-disabled" : "text-primary", {
            "archived-v2": obj.isArchived,
            "group/row hover:bg-surface-primary-hover": shouldShowRowHoverEffect,
            "hover:archived-hover-v2": shouldShowRowHoverEffect && obj.isArchived,
            "bg-surface-primary-selected": isRowSelected,
        });
    };
    const selectRowPrefixId = `select-row-prefix-${tableId}`;
    return (React.createElement("tbody", { className: "relative" },
        React.createElement("span", { className: "sr-only" },
            React.createElement("span", { id: selectRowPrefixId }, "Select row")),
        data.map((obj, index) => {
            const row = obj.rowData;
            if (obj.isGrouped === true) {
                isGroupedRows = true;
            }
            const isRowFocusable = !_.some([
                onRowClick === noop,
                obj.isDisabled,
                obj.isGrouped,
                obj.disableRowClick,
            ]);
            const rowLabel = obj["aria-label"];
            const checkboxAriaLabel = rowLabel
                ? `Select row ${rowLabel}`
                : undefined;
            const getTabIndex = () => {
                if (!isRowFocusable)
                    return;
                return 0;
            };
            const handleRowKeyDown = (e) => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    onRowClick(obj.id);
                }
            };
            return (React.createElement("tr", { className: getTableRowClasses(obj), key: obj.id, tabIndex: getTabIndex(), onKeyDown: handleRowKeyDown }, updatedHeaders.map((header, headerIndex) => {
                var _a, _b, _c, _d;
                let cellData;
                // Get the first data cell key (after checkbox and row_prefix) for aria-labelledby
                const firstDataCellKey = (_a = updatedHeaders.find((h) => h.key !== "checkbox" && h.key !== "row_prefix")) === null || _a === void 0 ? void 0 : _a.key;
                const cellLabelId = `table-cell-${tableId}-${obj.id}-${firstDataCellKey}`;
                if (header.key === "checkbox" && !obj.isGrouped) {
                    cellData = {
                        key: header.key,
                        style: checkboxCellStyles,
                        value: (React.createElement(Checkbox, { dsVersion: "2.0", "aria-label": checkboxAriaLabel, "aria-labelledby": checkboxAriaLabel
                                ? undefined
                                : `${selectRowPrefixId} ${cellLabelId}`, disabled: obj.isCheckboxDisabled, isChecked: _.includes(rowsSelected, obj.id), onChange: (e) => onCheckboxClick(obj.id, e), shouldStopPropagation: true, borderVariant: "subtle", testId: getTestId({
                                testId,
                                appendText: "table-row-" + obj.id,
                            }) })),
                    };
                }
                else {
                    cellData = row.filter((cell) => header.key === cell.key)[0];
                }
                const isRowClickable = header.key !== "row_prefix" && isRowFocusable;
                const isNextRowSelected = () => {
                    if (index !== data.length - 1) {
                        const nextRow = data[index + 1];
                        if (_.includes(rowsSelected, nextRow.id)) {
                            return true;
                        }
                    }
                    return false;
                };
                const isRowSelected = _.includes(rowsSelected, obj.id);
                const cellSizeClasses = () => {
                    if (obj.isGrouped)
                        return "h-11 text-label-s";
                    return "h-11 text-body";
                };
                const cellSpan = (_b = cellData === null || cellData === void 0 ? void 0 : cellData.rowSpan) !== null && _b !== void 0 ? _b : 1;
                const hideSpannedCellBorder = () => {
                    if (cellSpan > 1) {
                        return index + cellSpan >= data.length;
                    }
                    return false;
                };
                // Focus border classes - applied when row is focused via keyboard navigation
                // Each cell needs individual border control to create a complete outline around the entire row
                const focusBorderClasses = {
                    // Left border - only on the first cell to avoid duplicate borders
                    "group-focus-visible/focusRow:border-l group-focus-visible/focusRow:border-l-[color:var(--border-focus)]": headerIndex === 0,
                    // Right border - only on the last cell to avoid duplicate borders
                    "group-focus-visible/focusRow:border-r group-focus-visible/focusRow:border-r-[color:var(--border-focus)]": headerIndex === updatedHeaders.length - 1,
                    // Top and bottom borders - on all cells to create continuous horizontal lines
                    "group-focus-visible/focusRow:border-y group-focus-visible/focusRow:border-y-[color:var(--border-focus)]": isRowFocusable,
                };
                const getCellPaddingClasses = () => {
                    if (header.key === "checkbox") {
                        const hasDropdownOptions = Array.isArray(selectAllDropdownOptions) &&
                            selectAllDropdownOptions.length > 0;
                        return hasDropdownOptions ? "px-2.5 w-5" : "px-2 w-5";
                    }
                    if (header.key === "row_prefix") {
                        return "px-3 w-5 bg-surface-primary-enabled";
                    }
                    return "px-3";
                };
                const cellContainerClasses = cx("group/tableCell border-secondary", getCellPaddingClasses(), cellSizeClasses(), focusBorderClasses, {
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
                        (showBorder ||
                            showLastRowBorder ||
                            (!hideSpannedCellBorder() && index !== data.length - 1)),
                    "border-l-1": showBorder &&
                        ((headers[0].key === "row_prefix"
                            ? header.key === headers[1].key
                            : header.key === headers[0].key) ||
                            (obj.isGrouped && header.key !== "row_prefix")),
                    "border-r-1": showBorder && header.key !== "row_prefix",
                    // cell backgrounds
                    "archived-v2 group-hover/row:archived-hover-v2 bg-surface-primary-enabled group-hover/row:bg-surface-primary-hover": obj.isArchived &&
                        header.isSticky &&
                        !isRowSelected &&
                        header.key !== "row_prefix",
                    "bg-surface-primary-enabled group-hover/row:bg-surface-primary-hover": !obj.isArchived &&
                        !obj.isDisabled &&
                        !obj.isGrouped &&
                        header.key !== "row_prefix",
                    // Grouped Row Background
                    "bg-surface-secondary-enabled": !obj.isArchived &&
                        !obj.isDisabled &&
                        obj.isGrouped &&
                        header.key !== "row_prefix",
                    // Disabled Row Background
                    "bg-surface-primary-disabled": obj.isDisabled && header.key !== "row_prefix",
                    // Selected Row Background
                    "bg-surface-primary-selected": !obj.isArchived &&
                        isRowSelected &&
                        header.key !== "row_prefix",
                    "archived-v2 group-hover/row:archived-hover-v2 bg-surface-primary-selected": obj.isArchived &&
                        header.isSticky &&
                        isRowSelected &&
                        header.key !== "row_prefix",
                });
                if (cellData && !_.includes(hiddenColumns, header.key))
                    return (React.createElement("td", { key: header.key, colSpan: (_c = cellData === null || cellData === void 0 ? void 0 : cellData.colSpan) !== null && _c !== void 0 ? _c : 1, rowSpan: (_d = cellData === null || cellData === void 0 ? void 0 : cellData.rowSpan) !== null && _d !== void 0 ? _d : 1, id: header.key === firstDataCellKey ? cellLabelId : undefined, className: cellContainerClasses, onClick: () => isRowClickable && onRowClick(obj.id), onKeyDown: (e) => e.stopPropagation(), "data-test-id": getTestId({
                            testId,
                            appendText: "table-row-" + obj.id,
                        }), style: header.isSticky
                            ? Object.assign(Object.assign({ left: getColumnOffset(stickyColumns, header, headers), zIndex: 220 }, header.style), cellData.style) : Object.assign(Object.assign({}, header.style), cellData.style) }, cellData && (React.createElement(TableCell, { cellData: cellData, header: header, isGrouped: obj.isGrouped, stickyColumns: stickyColumns, tableId: tableId }))));
            })));
        })));
};
//# sourceMappingURL=TableBody.js.map
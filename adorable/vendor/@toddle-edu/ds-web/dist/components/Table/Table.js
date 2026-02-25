import React, { useState } from "react";
import _, { noop } from "lodash";
import { TableHeader } from "./TableHeader";
import { TableBody } from "./TableBody";
import { Dropdown, DropdownMenu } from "../../deprecated/Dropdown";
import { Checkbox } from "../../deprecated/Checkbox";
import { ButtonDisclosure } from "../../deprecated/Button";
import { nanoid } from "nanoid";
import { ConfigureColumns } from "./ConfigureColumns";
import { getTestId } from "../../Utils/commonHelpers";
import { TableContext } from "./context/TableContext";
export const TableV2 = (props) => {
    const { headers = [], data = [], rowsSelected, onRowSelection, scrollContainerRef, selectAllDropdownOptions, onSelectAllDropdownOptionClick = noop, tableId, isSelectAllCheckboxDisabled = false, onSelectAllCheckboxClick, testId, } = props;
    let { showBorder = false, headerTheme } = props;
    const defaultProps = { parent: "root", level: 0, children: [] };
    let updatedHeaders = [];
    const [stickyColumns, setStickyColumns] = useState(rowsSelected && onRowSelection ? [{ key: "checkbox" }] : []);
    const [activeSelectAllDropdown, setActiveSelectAllDropdown] = useState("");
    const [isSelectAllDropdownVisible, setIsSelectAllDropdownVisible] = useState(false);
    if (headerTheme === undefined &&
        data.filter((row) => row.isGrouped).length > 0) {
        headerTheme = "light";
    }
    // Searching and adding headers in Breadth First search manner - BFS
    const findSubheader = (rootHeader, leveledHeaders, headers) => {
        if (rootHeader.children && rootHeader.children.length === 0) {
            return;
        }
        else if (rootHeader.children && rootHeader.children.length > 0) {
            const childrenHeaders = headers.filter((header) => rootHeader.children && rootHeader.children.includes(header.key));
            childrenHeaders.forEach((header) => {
                if (rootHeader.isSticky) {
                    header.isSticky = true;
                }
                else {
                    header.isSticky = false;
                }
                if (rootHeader.rowSpan &&
                    header.level < rootHeader.level + rootHeader.rowSpan) {
                    header.level = rootHeader.level + rootHeader.rowSpan;
                }
                leveledHeaders.push(Object.assign(Object.assign({}, defaultProps), header));
            });
            childrenHeaders.forEach((header) => {
                findSubheader(header, leveledHeaders, headers);
            });
        }
    };
    const onCheckboxClick = (value, e) => {
        let updatedCheckedRows = [...(rowsSelected !== null && rowsSelected !== void 0 ? rowsSelected : [])];
        if (e.target.checked) {
            updatedCheckedRows.push(value);
        }
        else {
            updatedCheckedRows = updatedCheckedRows.filter((val) => val !== value);
        }
        if (onRowSelection)
            onRowSelection(updatedCheckedRows);
        setActiveSelectAllDropdown("");
    };
    const handleSelectAllCheckboxClick = (e) => {
        // we are resetting the rowsSelected array every time the select all checkbox is clicked
        let updatedCheckedRows = [];
        if (e.target.checked) {
            data.forEach((obj) => {
                if (!obj.isGrouped && !obj.isCheckboxDisabled) {
                    updatedCheckedRows.push(obj.id);
                }
            });
        }
        if (onSelectAllCheckboxClick)
            onSelectAllCheckboxClick(updatedCheckedRows);
        else if (onRowSelection)
            onRowSelection(updatedCheckedRows);
        setActiveSelectAllDropdown("");
    };
    // Sorting headers from parent to child - BFS
    // Firstly append all the root headers, and then while looping through the root headers,
    // find it's children in BFS manner and append to the same array
    let leveledHeaders = [];
    const level0Headers = headers.filter((header) => header.level === 0 ||
        header.parent === "root" ||
        !header.level ||
        !header.parent);
    level0Headers.forEach((header) => {
        leveledHeaders.push(Object.assign(Object.assign({}, defaultProps), header));
    });
    level0Headers.forEach((rootHeader) => {
        findSubheader(rootHeader, leveledHeaders, headers);
    });
    updatedHeaders = [...leveledHeaders];
    // ----------------------------------------------------
    const headerPrefix = _.remove(updatedHeaders, (header) => header.key === "row_prefix");
    if (rowsSelected && onRowSelection) {
        const activeCheckboxRowsCount = _.filter(data, (row) => !row.isGrouped && !row.isCheckboxDisabled).length;
        const checkedRowsCount = _.filter(data, (row) => rowsSelected.includes(row.id)).length;
        const selectAllCheckbox = (React.createElement(Checkbox, { dsVersion: "2.0", onChange: (e) => handleSelectAllCheckboxClick(e), isIndeterminate: data.length > 0 &&
                checkedRowsCount !== 0 &&
                activeCheckboxRowsCount !== checkedRowsCount, isChecked: data.length > 0 &&
                checkedRowsCount !== 0 &&
                activeCheckboxRowsCount === checkedRowsCount, "aria-label": "select all checkbox", disabled: activeCheckboxRowsCount === 0 || isSelectAllCheckboxDisabled, shouldStopPropagation: true, testId: getTestId({ testId, appendText: "table-select-all" }) }));
        updatedHeaders = _.concat([
            {
                key: "checkbox",
                isSticky: true,
                parent: "root",
                children: [],
                level: 0,
                rowSpan: 1,
                value: selectAllDropdownOptions ? (React.createElement(Dropdown, { overlay: React.createElement(DropdownMenu, { dsVersion: "2.0", options: selectAllDropdownOptions, onClick: (e) => {
                            setActiveSelectAllDropdown(e.key);
                            onSelectAllDropdownOptionClick(e);
                            setIsSelectAllDropdownVisible(false);
                        }, value: activeSelectAllDropdown, showSelection: true, testId: getTestId({ testId, appendText: "table-select-all" }) }), visible: isSelectAllDropdownVisible, onVisibleChange: (visible) => {
                        setIsSelectAllDropdownVisible(visible);
                    }, getPopupContainer: () => document.getElementById(tableId !== null && tableId !== void 0 ? tableId : "tableHeader") },
                    React.createElement(ButtonDisclosure, { dsVersion: "2.0", size: "small", variant: "neutral", type: "plain", "aria-label": "select all options", className: "pr-2.5 !gap-1", isActivated: isSelectAllDropdownVisible, testId: getTestId({
                            testId,
                            appendText: "table-select-all-dropdown",
                        }) }, selectAllCheckbox))) : (selectAllCheckbox),
            },
        ], updatedHeaders);
    }
    updatedHeaders = _.concat(headerPrefix, updatedHeaders);
    // If it is a multi level header, show border by default
    if (leveledHeaders.length > level0Headers.length)
        showBorder = true;
    return (React.createElement(TableContext.Provider, { value: { userHeaders: headers } },
        React.createElement("table", { "data-ds-version": "2.0", className: "w-full border-separate", style: {
                borderSpacing: "0px 0px",
            } },
            React.createElement(TableHeader, Object.assign({}, props, { headers: updatedHeaders, stickyColumns: stickyColumns, setStickyColumns: setStickyColumns, scrollContainerRef: scrollContainerRef, showBorder: showBorder, headerTheme: headerTheme, tableId: tableId })),
            React.createElement(TableBody, Object.assign({}, props, { headers: updatedHeaders, stickyColumns: stickyColumns, onCheckboxClick: onCheckboxClick, showBorder: showBorder })))));
};
const ConfigureColumnsModule = (props) => {
    const { value, dndKey = nanoid(), testId, paddingY = "16px", dragIconStyles = { left: 18 }, title, width = "480px", height = "620px", onSave, leftControls, lang, } = props;
    return (React.createElement(ConfigureColumns, { dndKey: dndKey, value: value, testId: testId, paddingY: paddingY, dragIconStyles: dragIconStyles, title: title, width: width, height: height, onSave: onSave, leftControls: leftControls, lang: lang }));
};
TableV2.ConfigureColumns = ConfigureColumnsModule;
//# sourceMappingURL=Table.js.map
import React, { useState } from "react";
import _, { noop } from "lodash";
import { TableHeader } from "./TableHeader";
import { TableBody } from "./TableBody";
import { Dropdown, DropdownMenu } from "../Dropdown";
import { Checkbox } from "../Checkbox";
import { ButtonDisclosure } from "../Button";
export const sortTypes = ["toggle", "dropdown"];
export const Table = (props) => {
    const { headers = [], data = [], rowsSelected, onRowSelection, scrollContainerRef, selectAllDropdownOptions, selectAllDropdownCallback = noop, } = props;
    const [stickyColumns, setStickyColumns] = useState([]);
    const [activeSelectAllDropdown, setActiveSelectAllDropdown] = useState("");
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
    const onSelectAllCheckboxClick = (e) => {
        let updatedCheckedRows = [];
        if (e.target.checked) {
            _.map(data, (obj) => !obj.isGrouped && updatedCheckedRows.push(obj.id));
        }
        if (onRowSelection)
            onRowSelection(updatedCheckedRows);
        setActiveSelectAllDropdown("");
    };
    let updatedHeaders = [...headers];
    const headerPrefix = _.remove(updatedHeaders, (header) => header.key === "row_prefix");
    if (rowsSelected && onRowSelection) {
        const selectAllCheckbox = (React.createElement(Checkbox, { onChange: (e) => onSelectAllCheckboxClick(e), isIndeterminate: rowsSelected.length > 0 &&
                rowsSelected.length !== _.filter(data, (row) => !row.isGrouped).length, isChecked: data.length > 0 &&
                rowsSelected.length === _.filter(data, (row) => !row.isGrouped).length, shouldStopPropagation: true }));
        updatedHeaders = _.concat([
            {
                key: "checkbox",
                isSticky: true,
                value: selectAllDropdownOptions ? (React.createElement(Dropdown, { overlay: React.createElement(DropdownMenu, { options: selectAllDropdownOptions, onClick: (e) => {
                            setActiveSelectAllDropdown(e.key);
                            selectAllDropdownCallback(e);
                        }, value: activeSelectAllDropdown, showSelection: true }) },
                    React.createElement(ButtonDisclosure, { variant: "plain", className: "pr-2.5" }, selectAllCheckbox))) : (selectAllCheckbox),
            },
        ], updatedHeaders);
    }
    updatedHeaders = _.concat(headerPrefix, updatedHeaders);
    return (React.createElement("table", { className: "w-full" },
        React.createElement(TableHeader, Object.assign({}, props, { headers: updatedHeaders, stickyColumns: stickyColumns, setStickyColumns: setStickyColumns, scrollContainerRef: scrollContainerRef })),
        React.createElement(TableBody, Object.assign({}, props, { headers: updatedHeaders, stickyColumns: stickyColumns, onCheckboxClick: onCheckboxClick }))));
};
//# sourceMappingURL=Table.js.map
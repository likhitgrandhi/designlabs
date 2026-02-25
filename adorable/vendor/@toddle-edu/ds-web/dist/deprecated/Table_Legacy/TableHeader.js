import React, { useState } from "react";
import cx from "classnames";
import _ from "lodash";
import { TableHeaderCell } from "./TableHeaderCell";
export const TableHeader = (props) => {
    const { headerTheme = "light", headers = [], filterConfig = [] } = props;
    const stickyColumnWidths = [];
    const getDropdownOptionKey = () => {
        var _a, _b, _c;
        const header = _.find(headers, { entity: (_a = filterConfig[0]) === null || _a === void 0 ? void 0 : _a.entity });
        const dropdownOption = _.find(header === null || header === void 0 ? void 0 : header.sortOptions, {
            sortEntity: (_b = filterConfig[0]) === null || _b === void 0 ? void 0 : _b.sortEntity,
            direction: (_c = filterConfig[0]) === null || _c === void 0 ? void 0 : _c.direction,
        });
        return dropdownOption === null || dropdownOption === void 0 ? void 0 : dropdownOption.key;
    };
    const [activeDropdownKey, setActiveDropdownKey] = useState(getDropdownOptionKey());
    return (React.createElement("thead", null,
        React.createElement("tr", { className: cx(headerTheme === "dark" ? "text-textOn" : "text-textDefault") }, headers.map((header) => (React.createElement(TableHeaderCell, Object.assign({}, props, { key: header.key, header: header, stickyColumnWidths: stickyColumnWidths, activeDropdownKey: activeDropdownKey, setActiveDropdownKey: setActiveDropdownKey })))))));
};
//# sourceMappingURL=TableHeader.js.map
import React, { useEffect, useState } from "react";
import cx from "classnames";
import _ from "lodash";
import { TableHeaderCell } from "./TableHeaderCell";
import { HeaderCellBackgroundVariantStyleMap, leafHeaders, } from "./commonHelpers";
export const TableHeader = (props) => {
    const { headers = [], filterConfig = [], isHeaderFixed, stickyColumns, tableId = "tableHeader", } = props;
    let { headerTheme } = props;
    const stickyColumnWidths = stickyColumns !== null && stickyColumns !== void 0 ? stickyColumns : [];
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
    const [headerLevels, setHeaderLevels] = useState([]);
    useEffect(() => {
        const levels = [];
        let level = 0;
        // Segregating headers into different arrays based on levels
        while (1) {
            const levelData = headers.filter((header) => header.level === level);
            if (levelData.length === 0)
                break;
            levels.push(levelData);
            level++;
        }
        const maxLevel = levels.length;
        // Handle rowSpan values
        levels.forEach((level, idx) => {
            level.forEach((header, i) => {
                var _a, _b;
                if (((_a = header.children) === null || _a === void 0 ? void 0 : _a.length) === 0) {
                    levels[idx][i].rowSpan = maxLevel - (header.level ? header.level : 0);
                }
                else {
                    levels[idx][i].rowSpan = (_b = header.rowSpan) !== null && _b !== void 0 ? _b : 1;
                }
                const maxChildren = leafHeaders(headers, header).length;
                levels[idx][i].colSpan = maxChildren;
            });
        });
        setHeaderLevels(levels);
    }, [headers]);
    // If multi-level header, then default theme subtle else light
    if (headerTheme === undefined) {
        headerTheme = headerLevels.length > 1 ? "subtle" : "light";
    }
    const headerClass = cx(HeaderCellBackgroundVariantStyleMap[headerTheme], {
        "sticky top-0": isHeaderFixed,
    });
    return (React.createElement("thead", { className: headerClass, style: isHeaderFixed ? { zIndex: 230 } : {}, id: tableId }, headerLevels.map((headerLevel, idx) => (React.createElement("tr", { className: cx(headerTheme === "dark" ? "text-textOn" : "text-textDefault"), key: idx }, headerLevel.map((header) => (React.createElement(TableHeaderCell, Object.assign({}, props, { key: header.key, header: header, headers: headers, stickyColumnWidths: stickyColumnWidths, activeDropdownKey: activeDropdownKey, setActiveDropdownKey: setActiveDropdownKey, headerTheme: headerTheme, isSubheader: idx > 0 })))))))));
};
//# sourceMappingURL=TableHeader.js.map
import _ from "lodash";
import { noop } from "lodash";
import cx from "classnames";
import React, { useEffect, useRef } from "react";
import { getColumnOffset } from "./commonHelpers";
import { TableCell } from "./TableCell";
export const TableHeaderCell = (props) => {
    const { headerTheme = "light", header, data = [], isHeaderFixed = false, filterConfig = [], stickyColumns = [], setStickyColumns = noop, hiddenColumns = [], selectAllDropdownOptions = [], stickyColumnWidths = [], activeDropdownKey, setActiveDropdownKey = noop, } = props;
    const cellRef = useRef(null);
    useEffect(() => {
        const handleResize = () => {
            if (header.isSticky && cellRef.current) {
                const index = _.findIndex(stickyColumnWidths, {
                    key: header.key,
                });
                if (index > -1) {
                    stickyColumnWidths[index].width = cellRef.current.offsetWidth;
                }
                else {
                    stickyColumnWidths.push({
                        key: header.key,
                        width: cellRef.current.offsetWidth,
                    });
                }
                setStickyColumns([...stickyColumnWidths]);
            }
        };
        window.addEventListener("resize", handleResize);
        handleResize();
        return () => window.removeEventListener("resize", handleResize);
    }, [data]);
    const cellBackgroundClass = cx(header.key === "checkbox"
        ? {
            "px-4": !(selectAllDropdownOptions && selectAllDropdownOptions.length > 0),
        }
        : header.key === "row_prefix"
            ? "px-3 w-5"
            : "px-4", header.key !== "row_prefix"
        ? cx("border-b-1", headerTheme === "light"
            ? "bg-surfaceWhite border-borderSubtle"
            : "bg-surfaceDark border-borderDark")
        : "bg-surfaceWhite", {
        sticky: header.isSticky,
        "bg-surfaceSubtle": _.includes(_.map(filterConfig, (filter) => filter.entity), header.entity) && data.length,
    });
    const headerClass = cx("h-12 heading-6", {
        "sticky top-0": isHeaderFixed,
    });
    const getHeaderCellStyles = () => {
        let styles = {};
        if (header.isSticky) {
            styles = {
                left: getColumnOffset(stickyColumns, header),
                zIndex: 240,
            };
        }
        else if (isHeaderFixed) {
            styles = { zIndex: 230 };
        }
        return Object.assign(Object.assign({}, styles), header.style);
    };
    return !_.includes(hiddenColumns, header.key) ? (React.createElement("th", { ref: cellRef, key: header.key, className: cx(headerClass, cellBackgroundClass), style: getHeaderCellStyles() },
        React.createElement(TableCell, Object.assign({}, props, { header: header, cellData: header, isHeaderCell: true, activeDropdownKey: activeDropdownKey, setActiveDropdownKey: setActiveDropdownKey })))) : (React.createElement(React.Fragment, null));
};
//# sourceMappingURL=TableHeaderCell.js.map
import React, { useState } from "react";
import _ from "lodash";
import { Tooltip } from "../Tooltip";
import { IconDisclosure } from "../Button/IconDisclosure";
import { IconButton } from "../Button/IconButton";
import { Dropdown, DropdownMenu } from "../Dropdown";
import { DownArrowOutlined, UpDownArrowOutlined, UpArrowOutlined, } from "@toddle-edu/ds-icons";
import { noop } from "../../Utils/commonHelpers";
const SortFilter = (props) => {
    const { header, headerTheme = "light", filterConfig = [], filterCallback, } = props;
    const currentFilter = _.find(filterConfig, (filter) => filter.entity === header.entity);
    let icon = React.createElement(UpDownArrowOutlined, null);
    let tooltip = "Click to sort ascending";
    let updatedDirection = "ASC";
    if ((currentFilter === null || currentFilter === void 0 ? void 0 : currentFilter.direction) === "ASC") {
        icon = React.createElement(UpArrowOutlined, null);
        tooltip = "Click to sort descending";
        updatedDirection = "DESC";
    }
    else if ((currentFilter === null || currentFilter === void 0 ? void 0 : currentFilter.direction) === "DESC") {
        icon = React.createElement(DownArrowOutlined, null);
        tooltip = "Click to clear sorting";
        updatedDirection = "";
    }
    const updateFilterConfig = () => {
        var _a;
        let updatedFilterConfig = [...filterConfig];
        if (updatedDirection === "ASC") {
            updatedFilterConfig = [];
            updatedFilterConfig.push({
                entity: (_a = header.entity) !== null && _a !== void 0 ? _a : "",
                direction: updatedDirection,
                sortEntity: header.entity,
            });
        }
        else if (updatedDirection === "DESC") {
            updatedFilterConfig = filterConfig.map((filter) => {
                if (filter.entity === header.entity) {
                    filter.direction = updatedDirection;
                }
                return filter;
            });
        }
        else {
            updatedFilterConfig = filterConfig.filter((filter) => filter.entity !== header.entity);
        }
        return updatedFilterConfig;
    };
    const onClick = () => {
        if (filterCallback) {
            filterCallback(updateFilterConfig());
        }
    };
    return (React.createElement(Tooltip, { tooltip: tooltip },
        React.createElement(IconButton, { icon: icon, variant: headerTheme === "dark"
                ? "dark"
                : !_.includes(_.map(filterConfig, (filter) => filter.entity), header.entity)
                    ? "plain"
                    : "plain-default", onClick: onClick })));
};
const DropdownFilter = (props) => {
    var _a;
    const { header, scrollContainerRef, filterConfig = [], filterCallback, activeDropdownKey = "", setActiveDropdownKey = noop, } = props;
    const [visible, setVisible] = useState(false);
    if (scrollContainerRef && (scrollContainerRef === null || scrollContainerRef === void 0 ? void 0 : scrollContainerRef.current)) {
        scrollContainerRef.current.onscroll = () => setVisible(false);
    }
    const isHeaderKeyInFilterConfig = _.includes(_.map(filterConfig, (filter) => filter.entity), header.entity);
    const dropdownOptions = [
        ...((_a = header.sortOptions) !== null && _a !== void 0 ? _a : []),
    ];
    // dropdownOptions.push(
    //   { key: "divider", label: "", isDivider: true },
    //   {
    //     key: "CLEAR",
    //     label: "Clear Sort",
    //     direction: "",
    //   }
    // );
    const updateFilterConfig = (selectedOption) => {
        var _a;
        let updatedFilterConfig = [...filterConfig];
        if (selectedOption.key === "CLEAR") {
            updatedFilterConfig = filterConfig.filter((filter) => filter.entity !== header.entity);
        }
        else if (isHeaderKeyInFilterConfig) {
            updatedFilterConfig = filterConfig.map((filter) => {
                if (filter.entity === header.entity) {
                    filter.direction = selectedOption.direction;
                    filter.sortEntity = selectedOption.sortEntity;
                }
                return filter;
            });
        }
        else {
            updatedFilterConfig = [];
            updatedFilterConfig.push({
                entity: (_a = header.entity) !== null && _a !== void 0 ? _a : "",
                direction: selectedOption.direction,
                sortEntity: selectedOption.sortEntity,
            });
        }
        return updatedFilterConfig;
    };
    const onDropdownOptionClick = (e) => {
        setVisible(false);
        const selectedOption = dropdownOptions.filter((option) => option.key === e.key)[0];
        if (filterCallback) {
            filterCallback(updateFilterConfig(selectedOption));
            setActiveDropdownKey(e.key !== "CLEAR"
                ? e.key
                : isHeaderKeyInFilterConfig
                    ? ""
                    : activeDropdownKey);
        }
    };
    const options = [
        {
            key: "1",
            label: "Sort by",
            isItemGroup: true,
            options: dropdownOptions,
        },
    ];
    const overlay = (React.createElement(DropdownMenu, { options: options, showSelection: true, onClick: onDropdownOptionClick, value: isHeaderKeyInFilterConfig ? activeDropdownKey : "" }));
    return (React.createElement(Dropdown, { overlay: overlay, visible: visible, onVisibleChange: (visible) => {
            setVisible(visible);
        }, getPopupContainer: (el) => el },
        React.createElement(IconDisclosure, { variant: "plain", isActivated: visible })));
};
export const HeaderFilter = (props) => {
    const { header } = props;
    return header.sortType === "dropdown" ? (React.createElement(DropdownFilter, Object.assign({}, props))) : (React.createElement(SortFilter, Object.assign({}, props)));
};
/* Method to Primary and Secondary Sorting over column data (strings/numbers)
and updating filterConfig state in DS */
// export interface sortByExtraParams {
//   fromDropdown?: boolean;
//   clearSort?: boolean;
// }
// export const sortColumnData = (config: Array<FilterObject>, props: TableProps) => {
//   const { headers, data = [], hasSecondarySort = false } = props;
//   const [filterConfig, setFilterConfig] = useState(config);
//   const primaryOrSecondarySorting = (
//     sortType: string,
//     row1: RowData,
//     row2: RowData
//   ): number => {
//     const rowData1 = row1.rowData;
//     const rowData2 = row2.rowData;
//     const key = sortType === "primary" ? "key" : "secondaryKey";
//     const directionKey =
//       sortType === "primary" ? "direction" : "secondaryKeyDirection";
//     const val1 =
//       _.filter(rowData1, (cell) => cell.key === filterConfig[key])[0]?.value ??
//       "";
//     const val2 =
//       _.filter(rowData2, (cell) => cell.key === filterConfig[key])[0]?.value ??
//       "";
//     const a = _.isString(val1) ? val1.toLowerCase() : val1;
//     const b = _.isString(val2) ? val2.toLowerCase() : val2;
//     if (a < b) {
//       return filterConfig[directionKey] === "ascending"
//         ? -1
//         : filterConfig[directionKey] === "descending"
//         ? 1
//         : 0;
//     }
//     if (a > b) {
//       return filterConfig[directionKey] === "ascending"
//         ? 1
//         : filterConfig[directionKey] === "descending"
//         ? -1
//         : 0;
//     }
//     if (hasSecondarySort && sortType === "primary" && a == b) {
//       return primaryOrSecondarySorting("secondary", row1, row2);
//     }
//     return 0;
//   };
//   const sortedItems = useMemo(() => {
//     let sortableData = [...data];
//     sortableData.sort((row1, row2) => {
//       return primaryOrSecondarySorting("primary", row1, row2);
//     });
//     return sortableData;
//   }, [filterConfig, headers, data]);
//   const updateFilterConfigKeys = (key: string, clearSort: boolean) => {
//     if (clearSort) {
//       if (filterConfig.key === key) filterConfig.key = "";
//       if (filterConfig.secondaryKey === key) filterConfig.secondaryKey = "";
//     } else if (!hasSecondarySort) {
//       if (filterConfig.key !== key) {
//         filterConfig.key = key;
//         filterConfig.direction = "";
//       }
//     } else {
//       if (filterConfig.key === "" || filterConfig.key === undefined) {
//         filterConfig.key = key;
//       } else if (
//         filterConfig.secondaryKey === "" ||
//         filterConfig.secondaryKey === undefined
//       ) {
//         if (filterConfig.key !== key) {
//           filterConfig.secondaryKey = key;
//         }
//       } else if (
//         filterConfig.key !== key &&
//         filterConfig.secondaryKey !== key
//       ) {
//         filterConfig.key = filterConfig.secondaryKey;
//         filterConfig.direction = filterConfig.secondaryKeyDirection;
//         filterConfig.secondaryKey = key;
//         filterConfig.secondaryKeyDirection = "";
//       }
//     }
//   };
//   const updateFilterConfigDirections = (
//     directionKey: keyof FilterObject,
//     fromDrodpown?: boolean
//   ) => {
//     if (fromDrodpown) {
//       filterConfig[directionKey] = "";
//     } else if (
//       filterConfig[directionKey] === "" ||
//       filterConfig[directionKey] === undefined
//     ) {
//       filterConfig[directionKey] = "ascending";
//     } else if (filterConfig[directionKey] === "ascending") {
//       filterConfig[directionKey] = "descending";
//     } else if (filterConfig[directionKey] === "descending") {
//       if (directionKey === "direction") {
//         filterConfig.key = filterConfig.secondaryKey ?? "";
//         filterConfig.direction = filterConfig.secondaryKeyDirection ?? "";
//       }
//       filterConfig.secondaryKey = "";
//       filterConfig.secondaryKeyDirection = "";
//     }
//   };
//   const requestSort = (key: string, extraParams: sortByExtraParams) => {
//     const { fromDropdown = false, clearSort = false } = extraParams;
//     updateFilterConfigKeys(key, clearSort);
//     filterConfig.key === key
//       ? updateFilterConfigDirections("direction", fromDropdown)
//       : updateFilterConfigDirections("secondaryKeyDirection", fromDropdown);
//     setFilterConfig({
//       key: filterConfig.key,
//       direction: filterConfig.direction,
//       secondaryKey: filterConfig.secondaryKey,
//       secondaryKeyDirection: filterConfig.secondaryKeyDirection,
//     });
//   };
//   // console.log(filterConfig);
//   return { sortedItems, requestSort, filterConfig };
// };
//# sourceMappingURL=TableHeaderFilter.js.map
import React, { useState, useRef, useEffect } from "react";
import _ from "lodash";
import { Tooltip } from "../Tooltip";
import { IconDisclosure } from "../Button/IconDisclosure";
import { IconButton } from "../Button/IconButton";
import { Dropdown, DropdownMenu } from "../Dropdown";
import { DownArrowOutlined, UpDownArrowOutlined, UpArrowOutlined, } from "@toddle-edu/ds-icons";
import { convertStringToKebabCase, getTestId, noop, } from "../../Utils/commonHelpers";
import { IconButtonVariantStyleMap } from "./commonHelpers";
import { elevations } from "@toddle-edu/ds-theme";
import { Checkbox } from "../Checkbox";
import { Button } from "../Button";
import cx from "classnames";
import { SearchInput } from "../SearchInput";
import { useTranslation } from "../../Utils/DSContext";
const SortFilter = (props) => {
    const { header, headerTheme = "light", filterConfig = [], filterCallback, t, testId, } = props;
    const currentFilter = _.find(filterConfig, (filter) => filter.entity === header.entity);
    let icon = React.createElement(UpDownArrowOutlined, null);
    let tooltip = t("sort_ascending");
    let updatedDirection = "ASC";
    if ((currentFilter === null || currentFilter === void 0 ? void 0 : currentFilter.direction) === "ASC") {
        icon = React.createElement(UpArrowOutlined, null);
        tooltip = t("sort_descending");
        updatedDirection = "DESC";
    }
    else if ((currentFilter === null || currentFilter === void 0 ? void 0 : currentFilter.direction) === "DESC") {
        icon = React.createElement(DownArrowOutlined, null);
        tooltip = t("clear_sorting");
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
                columnKey: header.key,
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
        React.createElement(IconButton, { size: "medium", isCompact: true, icon: icon, variant: IconButtonVariantStyleMap[headerTheme], onClick: onClick, testId: getTestId({
                testId,
                appendText: header.key + "-sort",
            }) })));
};
// Dropdown Filter/Sort - New Feature
const DropdownFilter = (props) => {
    var _a;
    const { header, scrollContainerRef, filterConfig = [], filterCallback, activeDropdownKey = "", setActiveDropdownKey = noop, headerTheme = "light", tableId = "tableHeader", t, testId, size = "large", } = props;
    const [visible, setVisible] = useState(false);
    const [searchText, setSearchText] = useState("");
    const searchInputRef = useRef(null);
    const [showFilterOptions, setShowFilterOptions] = useState([]);
    const [selectedFilters, setSelectedFilters] = useState([]);
    const getDefaultFilters = () => {
        let defaultFilters = [];
        if (filterConfig.length > 0) {
            filterConfig.forEach((filter) => {
                defaultFilters = filter.filterValues ? filter.filterValues : [];
            });
        }
        return defaultFilters;
    };
    useEffect(() => {
        setSelectedFilters(getDefaultFilters());
    }, [filterConfig]);
    useEffect(() => {
        var _a, _b;
        const showData = [];
        if (searchText === "") {
            (_a = header.filterOptions) === null || _a === void 0 ? void 0 : _a.dropdownOptions.forEach((filterType) => {
                const filterTypeData = [];
                filterType.options.forEach((option) => filterTypeData.push(option));
                if (filterTypeData.length > 0) {
                    showData.push({ label: filterType.label, options: filterTypeData });
                }
            });
        }
        else {
            const searchTextLower = searchText.toLowerCase();
            (_b = header.filterOptions) === null || _b === void 0 ? void 0 : _b.dropdownOptions.forEach((filterType) => {
                const filterTypeData = [];
                filterType.options.forEach((option) => {
                    if (option.label.toLowerCase().includes(searchTextLower)) {
                        filterTypeData.push(option);
                    }
                });
                if (filterTypeData.length > 0) {
                    showData.push({ label: filterType.label, options: filterTypeData });
                }
            });
        }
        setShowFilterOptions(showData);
    }, [searchText]);
    if (scrollContainerRef && (scrollContainerRef === null || scrollContainerRef === void 0 ? void 0 : scrollContainerRef.current)) {
        scrollContainerRef.current.onscroll = () => {
            setVisible(false);
            resetDefault();
        };
    }
    const checklistOverlayClasses = cx("rounded-2 bg-surfaceWhite shadow-none border border-borderSubtle");
    const searchContainerClasses = cx("p-4");
    const resetDefaultClasses = cx("text-label-3 text-interactiveTwoDefault mt-3.5 mb-2 mx-4 cursor-pointer w-max");
    const groupLabelClasses = cx("text-textDefault text-label-2 py-2.5 px-4");
    const filterContainerClasses = cx("min-h-56 overflow-scroll", {
        "flex justify-center items-center": showFilterOptions.length === 0,
    });
    const onAdd = (e) => {
        if (filterCallback) {
            filterCallback(updateFilterConfig());
        }
        setVisible(false);
    };
    const onCancel = (e) => {
        resetDefault();
        setVisible(false);
    };
    const resetDefault = () => {
        setSearchText("");
        setSelectedFilters(getDefaultFilters());
    };
    const onSearchTextChange = (value) => {
        setSearchText(value.trim());
    };
    const updateFilterConfig = () => {
        var _a, _b, _c;
        if (selectedFilters.length == 0) {
            return [];
        }
        return [
            {
                entity: (_a = header.entity) !== null && _a !== void 0 ? _a : "",
                filterValues: selectedFilters,
                columnKey: (_c = (_b = header.filterOptions) === null || _b === void 0 ? void 0 : _b.columnKey) !== null && _c !== void 0 ? _c : header.key,
            },
        ];
    };
    const getChecklistItem = (label, options, idx) => {
        const items = options.map(({ label, value, icon }, id) => {
            const hyphenatedValue = convertStringToKebabCase(value);
            return (React.createElement("div", { className: "flex justify-between py-3.5 px-4 place-items-center", key: `${idx}${id}${hyphenatedValue}` },
                React.createElement("span", { className: "text-textSubtle text-body-1 flex place-items-center" },
                    icon,
                    React.createElement("span", { className: icon ? "pl-2" : "" }, label)),
                React.createElement(Checkbox, { isChecked: selectedFilters.includes(value), onChange: (e) => {
                        if (selectedFilters.includes(value)) {
                            setSelectedFilters(selectedFilters.filter((filter) => filter != value));
                        }
                        else {
                            setSelectedFilters([...selectedFilters, value]);
                        }
                    }, borderVariant: "subtle", testId: getTestId({
                        testId,
                        appendText: header.key + "-filter-" + hyphenatedValue,
                    }) })));
        });
        return items.length > 0 ? (React.createElement(React.Fragment, null,
            idx != 0 && React.createElement("div", { className: "h-0.25 bg-borderSubtle mt-1" }),
            React.createElement("div", { className: groupLabelClasses }, label),
            items)) : (React.createElement(React.Fragment, null));
    };
    const overlayFilter = (React.createElement("div", { className: checklistOverlayClasses, style: Object.assign({ width: "316px", display: "inline-block" }, elevations["elevation-2B"]) },
        React.createElement("div", { className: searchContainerClasses },
            React.createElement(SearchInput, { ref: searchInputRef, size: "medium", value: searchText, onChange: (value) => {
                    onSearchTextChange(value);
                }, placeholder: `${t("search")}...`, testId: getTestId({
                    testId,
                    appendText: header.key + "-filter",
                }) })),
        React.createElement("div", { className: "h-0.25 bg-borderSubtle" }),
        React.createElement("div", { className: filterContainerClasses, style: { maxHeight: "288px" } }, showFilterOptions.length > 0 ? (React.createElement(React.Fragment, null,
            React.createElement("div", { className: resetDefaultClasses, onClick: resetDefault, "data-test-id": getTestId({
                    testId,
                    appendText: header.key + "-filter-reset-button",
                }) }, t("reset_to_default")), showFilterOptions === null || showFilterOptions === void 0 ? void 0 :
            showFilterOptions.map(({ label, options }, idx) => getChecklistItem(label, options, idx)))) : (React.createElement("div", { className: "text-subtitle-2 text-textSubtle" }, t("no_result")))),
        React.createElement("div", { className: "h-0.25 bg-borderSubtle" }),
        React.createElement("div", { className: "flex justify-between p-4" },
            React.createElement(Button, { size: "medium", variant: "outlined", className: "mr-2", isFullWidth: true, onClick: onCancel, testId: getTestId({
                    testId,
                    appendText: header.key + "-filter-cancel",
                }) }, t("cancel")),
            React.createElement(Button, { size: "medium", variant: "progressive", className: "ml-2", isFullWidth: true, onClick: onAdd, disabled: JSON.stringify(getDefaultFilters()) ===
                    JSON.stringify(selectedFilters), testId: getTestId({
                    testId,
                    appendText: header.key + "-filter-add",
                }) }, t("add")))));
    // For sort dropdown
    const isHeaderKeyInFilterConfig = _.includes(_.map(filterConfig, (filter) => filter.entity), header.entity);
    const dropdownOptions = [
        ...((_a = header.sortOptions) !== null && _a !== void 0 ? _a : []),
    ];
    const updateSortConfig = (selectedOption) => {
        var _a, _b;
        let updatedFilterConfig = [...filterConfig];
        if (selectedOption.key === "CLEAR") {
            updatedFilterConfig = filterConfig.filter((filter) => filter.entity !== header.entity);
        }
        else if (isHeaderKeyInFilterConfig) {
            updatedFilterConfig = filterConfig.map((filter) => {
                var _a;
                if (filter.entity === header.entity) {
                    filter.direction = selectedOption.direction;
                    filter.sortEntity = selectedOption.sortEntity;
                    filter.columnKey = (_a = selectedOption.columnKey) !== null && _a !== void 0 ? _a : header.key;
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
                columnKey: (_b = selectedOption.columnKey) !== null && _b !== void 0 ? _b : header.key,
            });
        }
        return updatedFilterConfig;
    };
    const onDropdownOptionClick = (e) => {
        setVisible(false);
        const selectedOption = dropdownOptions.filter((option) => option.key === e.key)[0];
        if (filterCallback) {
            filterCallback(updateSortConfig(selectedOption));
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
            label: t("sort_by"),
            isItemGroup: true,
            options: dropdownOptions,
        },
    ];
    const overlaySort = (React.createElement(DropdownMenu, { dsVersion: size === "large" ? "1.0" : "2.0", options: options, showSelection: true, onClick: onDropdownOptionClick, value: isHeaderKeyInFilterConfig ? activeDropdownKey : "", testId: getTestId({
            testId,
            appendText: header.key + "-filter",
        }) }));
    return (React.createElement(Dropdown, { overlay: header.filterOptions ? overlayFilter : overlaySort, visible: visible, onVisibleChange: (visible) => {
            setVisible(visible);
            if (!visible)
                resetDefault();
        }, getPopupContainer: () => document.getElementById(tableId) },
        React.createElement(IconDisclosure, { size: "medium", isCompact: true, variant: IconButtonVariantStyleMap[headerTheme], isActivated: visible, testId: getTestId({
                testId,
                appendText: header.key + "-filter",
            }) })));
};
export const HeaderFilter = (props) => {
    const { header, lang } = props;
    const t = useTranslation(lang);
    return header.sortType === "dropdown" ? (React.createElement(DropdownFilter, Object.assign({ t: t }, props))) : (React.createElement(SortFilter, Object.assign({ t: t }, props)));
};
//# sourceMappingURL=TableHeaderFilter.js.map
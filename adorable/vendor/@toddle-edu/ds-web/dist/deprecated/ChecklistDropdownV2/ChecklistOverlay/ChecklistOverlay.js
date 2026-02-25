var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import React, { useState, useEffect, useMemo, forwardRef, useRef } from "react";
import { Button } from "../../Button";
import { ChecklistContainer as DefaultChecklistContainer } from "../ChecklistContainer/ChecklistContainer";
import { VirtualizedChecklistContainer } from "../VirtualisedChecklistContainer/VirtualisedChecklistContainer";
import { noop, getTestId } from "../../../Utils/commonHelpers";
import { Divider } from "../../../components/Divider";
import cx from "classnames";
import { SearchInput } from "../../SearchInput";
import { useChecklistContext } from "../Context/ChecklistContext";
import { elevations } from "@toddle-edu/ds-theme";
import _ from "lodash";
import { useTranslation } from "../../../Utils/DSContext";
import { PaddingTopDropdownMap } from "../../../components/Dropdown/commonStyles";
const OverlayPaddingMap = {
    small: "py-1",
    medium: "py-1.5",
    large: "py-2",
};
const ConfirmationBlockPaddingMap = {
    small: "pb-2 pt-2.5",
    medium: "pb-2.5 pt-2.5",
    large: "pb-3 pt-2",
};
const ChecklistLabelStyleMap = {
    small: "text-label-s pt-2 pb-1",
    medium: "text-label pt-2 pb-1",
    large: "text-label-l pt-3 pb-1",
};
export const ChecklistOverlay = forwardRef((props, ref) => {
    const [searchText, setSearchText] = useState("");
    const [initialValue, setInitialValue] = useState(props.value);
    const searchInputRef = useRef(null);
    const onSearch = (searchValue) => {
        setSearchText(searchValue);
    };
    const t = useTranslation(props.lang);
    const { options = [], value, isSearchEnabled = false, allOptionLabel, showAllOption = false, allOptionPrefix, onSearchTextChange = onSearch, loader, isConfirmation = false, primaryButtonLabel = t("done"), secondaryButtonLabel = t("cancel"), onChange = noop, noResultLabel, checklistLabel, checklistContainerClassName, isMatchingTextEnabled = false, showSelectedOptionsOnTop = true, testId, sortSelectedOptions = true, onScrollEnd = noop, onVisibleChange = noop, placeholder = t("search"), noResultDescription, hasMultilineOptions = false, isVirtualized = false } = props, checklistContainerProps = __rest(props, ["options", "value", "isSearchEnabled", "allOptionLabel", "showAllOption", "allOptionPrefix", "onSearchTextChange", "loader", "isConfirmation", "primaryButtonLabel", "secondaryButtonLabel", "onChange", "noResultLabel", "checklistLabel", "checklistContainerClassName", "isMatchingTextEnabled", "showSelectedOptionsOnTop", "testId", "sortSelectedOptions", "onScrollEnd", "onVisibleChange", "placeholder", "noResultDescription", "hasMultilineOptions", "isVirtualized"]);
    const checklistContextConsumer = useChecklistContext();
    const [selectedValue, setSelectedValue] = useState(value);
    const [selectedKeysChanged, setSelectedKeysChanged] = useState(false);
    const [segregatedOptionsArray, setSegregatedOptionsArray] = useState(options);
    const getFilteredOptions = () => {
        const _searchText = searchText.trim();
        if (_searchText.length) {
            let newOptions = [];
            options.forEach((option) => {
                var _a, _b;
                if (option.options) {
                    // grouped options
                    if ((_a = option.label) === null || _a === void 0 ? void 0 : _a.toLocaleLowerCase().includes(_searchText.toLocaleLowerCase())) {
                        // return the entire group if the group label matches with search text
                        newOptions.push(Object.assign({}, option));
                    }
                    else {
                        // return only those child options that match with search text
                        const filteredChildOptions = option.options.filter((childOption) => {
                            var _a;
                            return (_a = childOption.label) === null || _a === void 0 ? void 0 : _a.toLocaleLowerCase().includes(_searchText.toLocaleLowerCase());
                        });
                        filteredChildOptions.length &&
                            newOptions.push(Object.assign(Object.assign({}, option), { options: filteredChildOptions }));
                    }
                }
                else {
                    // single options
                    ((_b = option.label) === null || _b === void 0 ? void 0 : _b.toLocaleLowerCase().includes(_searchText.toLocaleLowerCase())) &&
                        newOptions.push(option);
                }
            });
            return newOptions;
        }
        else {
            return options;
        }
    };
    const filteredOptions = searchText
        ? getFilteredOptions()
        : segregatedOptionsArray;
    const filterMatchedOptions = (option, checkedOptions, uncheckedOptions) => {
        value.includes(option.value)
            ? checkedOptions.push(option)
            : uncheckedOptions.push(option);
    };
    const sortOptions = (optionA, optionB) => {
        if (optionA.label != undefined && optionB.label != undefined) {
            return optionA.label.toString().toLowerCase() <
                optionB.label.toString().toLowerCase()
                ? -1
                : 1;
        }
        return 0;
    };
    // changing options sequence based on dropdown's visibility state
    useEffect(() => {
        //everytime dropdown is visible again, just filter the options array
        if (checklistContextConsumer.isVisible) {
            let allOptionsLength = 0;
            // counting number all available options across all groups
            options.forEach((option) => {
                option.options
                    ? (allOptionsLength += option.options.length)
                    : allOptionsLength++;
            });
            // if all items in grouped checklist is checked or if showSelectedOptionsOnTop is false
            if (!showSelectedOptionsOnTop) {
                setSegregatedOptionsArray(options);
            }
            else if (allOptionsLength === value.length) {
                sortSelectedOptions
                    ? setSegregatedOptionsArray([...options].sort(sortOptions))
                    : setSegregatedOptionsArray(options);
            }
            else {
                const checkedOptions = [];
                const uncheckedOptions = [];
                options.forEach((option) => {
                    const uncheckedSubOptions = [];
                    const checkedSubOptions = [];
                    option.options
                        ? option.options.forEach((sub_option) => {
                            filterMatchedOptions(sub_option, checkedSubOptions, uncheckedSubOptions);
                        })
                        : filterMatchedOptions(option, checkedOptions, uncheckedOptions);
                    sortSelectedOptions && checkedSubOptions.sort(sortOptions);
                    (checkedSubOptions.length || uncheckedSubOptions.length) &&
                        uncheckedOptions.push(Object.assign(Object.assign({}, option), { options: [...checkedSubOptions, ...uncheckedSubOptions] }));
                });
                sortSelectedOptions && checkedOptions.sort(sortOptions);
                setSegregatedOptionsArray(checkedOptions.concat(uncheckedOptions));
            }
        }
    }, [checklistContextConsumer.isVisible, options]);
    useEffect(() => {
        setSelectedValue(value);
        setSelectedKeysChanged(false);
    }, [value]);
    useEffect(() => {
        if (isSearchEnabled && searchInputRef) {
            setTimeout(() => {
                var _a;
                (_a = searchInputRef === null || searchInputRef === void 0 ? void 0 : searchInputRef.current) === null || _a === void 0 ? void 0 : _a.focus({ preventScroll: true });
            }, 100);
        }
    }, []);
    const checklistContainerId = useMemo(() => _.uniqueId("ds-checklist-overlay-"), []);
    useEffect(() => {
        const el = document.getElementById(checklistContainerId);
        // const loadMoreThreshold = 10; // px
        const onScroll = () => {
            if (el.scrollHeight - el.clientHeight - el.scrollTop < 1)
                onScrollEnd();
        };
        if (el) {
            el.addEventListener("scroll", onScroll);
            return () => {
                el.removeEventListener("scroll", onScroll);
            };
        }
    }, [onScrollEnd]);
    const checklistOverlayClasses = cx("rounded-2 bg-surface-primary-enabled shadow-none border border-secondary ", !isConfirmation
        ? OverlayPaddingMap[checklistContextConsumer.menuSize]
        : PaddingTopDropdownMap[checklistContextConsumer.menuSize]);
    const confirmationButtonsContainer = cx("flex px-4 border-t-1 border-secondary justify-center", ConfirmationBlockPaddingMap[checklistContextConsumer.menuSize]);
    const checklistLabelClasses = cx("px-4 text-left text-primary", ChecklistLabelStyleMap[checklistContextConsumer.menuSize]);
    const onPrimaryButtonClick = (e) => {
        onChange(selectedValue);
        onVisibleChange(false);
        checklistContextConsumer.setIsVisible(false);
    };
    const onSecondaryButtonClick = (e) => {
        onVisibleChange(false);
        checklistContextConsumer.setIsVisible(false);
    };
    // Memoized component to prevent unnecessary unmounting/mounting of checklist container
    const ChecklistContainer = useMemo(() => {
        if (isVirtualized) {
            return VirtualizedChecklistContainer;
        }
        return DefaultChecklistContainer;
    }, [isVirtualized]);
    return (React.createElement("div", { "data-ds-version": "2.0", ref: ref, style: Object.assign({}, elevations["elevation-2B"]), className: checklistOverlayClasses },
        checklistLabel && !isSearchEnabled && (React.createElement("div", { className: checklistLabelClasses }, checklistLabel)),
        isSearchEnabled && (React.createElement(React.Fragment, null,
            React.createElement("div", { onKeyUp: (e) => {
                    if (e.key === " ") {
                        e.preventDefault();
                    }
                } },
                React.createElement(SearchInput, { ref: searchInputRef, isDropdownSearch: true, size: checklistContextConsumer.menuSize, onChange: onSearchTextChange, placeholder: placeholder, testId: testId, dsVersion: "2.0" })),
            React.createElement(Divider, { dsVersion: "2.0" }))),
        React.createElement(ChecklistContainer, Object.assign({}, checklistContainerProps, { t: t, options: filteredOptions, value: selectedValue, noResultLabel: noResultLabel, onChange: (newValue) => {
                if (isConfirmation) {
                    setSelectedValue(newValue);
                    const selectedKeysAreEqual = _.isEqual(_.sortBy(newValue, (key) => key.toString()), _.sortBy(value, (key) => key.toString()));
                    setSelectedKeysChanged(!selectedKeysAreEqual);
                }
                else {
                    onChange(newValue);
                }
            }, allOptionLabel: allOptionLabel, allOptionPrefix: allOptionPrefix, showAllOption: showAllOption, loader: loader, checklistContainerClassName: checklistContainerClassName, searchText: searchText, isMatchingTextEnabled: isMatchingTextEnabled, checklistContainerId: checklistContainerId, noResultDescription: noResultDescription, testId: getTestId({
                testId: testId,
                appendText: "item",
            }), hasMultilineOptions: hasMultilineOptions })),
        isConfirmation && (React.createElement("div", { className: confirmationButtonsContainer },
            React.createElement(Button, { onClick: onSecondaryButtonClick, type: "outlined", variant: "neutral", className: "mr-4", isFullWidth: true, dsVersion: "2.0", size: checklistContextConsumer.menuSize, testId: getTestId({ testId, appendText: "secondary" }) }, secondaryButtonLabel),
            React.createElement(Button, { onClick: onPrimaryButtonClick, dsVersion: "2.0", type: "fill", variant: "progressive", isFullWidth: true, disabled: !selectedKeysChanged, size: checklistContextConsumer.menuSize, testId: getTestId({ testId, appendText: "primary" }) }, primaryButtonLabel)))));
});
ChecklistOverlay.displayName = "ChecklistOverlay";
//# sourceMappingURL=ChecklistOverlay.js.map
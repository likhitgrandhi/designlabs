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
import { ChecklistContainer, } from "../ChecklistContainer/ChecklistContainer";
import { noop, getTestId } from "../../../Utils/commonHelpers";
import { Divider } from "../../../components/Divider";
import cx from "classnames";
import { SearchInput } from "../../SearchInput";
import { useChecklistContext } from "../Context/ChecklistContext";
import { elevations } from "@toddle-edu/ds-theme";
import { uniqueId } from "lodash";
import { useTranslation } from "../../../Utils/DSContext";
export const ChecklistOverlay = forwardRef((props, ref) => {
    const [searchText, setSearchText] = useState("");
    const [initialValue, setInitialValue] = useState(props.value);
    const searchInputRef = useRef(null);
    const onSearch = (searchValue) => {
        setSearchText(searchValue);
    };
    const t = useTranslation(props.lang);
    const { options = [], value, isSearchEnabled = false, allOptionLabel, showAllOption = false, allOptionPrefix, hasAvatar = false, onSearchTextChange = onSearch, loader, isConfirmation = false, primaryButtonLabel = t("done"), secondaryButtonLabel = t("cancel"), onChange = noop, onVisibleChange = noop, noResultLabel, checklistLabel, checklistContainerClassName, isMatchingTextEnabled = false, showSelectedOptionsOnTop = true, testId, sortSelectedOptions = true, onScrollEnd = noop, placeholder = t("search") } = props, checklistContainerProps = __rest(props, ["options", "value", "isSearchEnabled", "allOptionLabel", "showAllOption", "allOptionPrefix", "hasAvatar", "onSearchTextChange", "loader", "isConfirmation", "primaryButtonLabel", "secondaryButtonLabel", "onChange", "onVisibleChange", "noResultLabel", "checklistLabel", "checklistContainerClassName", "isMatchingTextEnabled", "showSelectedOptionsOnTop", "testId", "sortSelectedOptions", "onScrollEnd", "placeholder"]);
    const checklistContextConsumer = useChecklistContext();
    const [selectedValue, setSelectedValue] = useState(value);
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
    }, [value]);
    useEffect(() => {
        if (isSearchEnabled && searchInputRef) {
            setTimeout(() => {
                var _a;
                (_a = searchInputRef === null || searchInputRef === void 0 ? void 0 : searchInputRef.current) === null || _a === void 0 ? void 0 : _a.focus({ preventScroll: true });
            }, 100);
        }
    }, []);
    const checklistContainerId = useMemo(() => uniqueId("ds-checklist-overlay-"), []);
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
    const checklistOverlayClasses = cx("rounded-2 bg-surfaceWhite shadow-none border border-borderSubtle", !isConfirmation ? "py-2" : "pt-2");
    const searchContainerClasses = cx("px-4 mb-4 mt-2");
    const confirmationButtonsContainer = cx("flex border-t-1 border-borderSubtle py-4 px-4 justify-center ");
    const checklistLabelClasses = cx("px-4 py-4 text-label-2 text-left");
    const onPrimaryButtonClick = (e) => {
        onChange(selectedValue);
        onVisibleChange(false);
        checklistContextConsumer.setIsVisible(false);
    };
    const onSecondaryButtonClick = (e) => {
        onVisibleChange(false);
        checklistContextConsumer.setIsVisible(false);
    };
    return (React.createElement("div", { "data-ds-version": "1.0", ref: ref, style: elevations["elevation-2B"], className: checklistOverlayClasses },
        checklistLabel && !isSearchEnabled && (React.createElement("div", { className: checklistLabelClasses }, checklistLabel)),
        isSearchEnabled && (React.createElement(React.Fragment, null,
            React.createElement("div", { className: searchContainerClasses, onKeyUp: (e) => {
                    if (e.key === " ") {
                        e.preventDefault();
                    }
                } },
                React.createElement(SearchInput, { ref: searchInputRef, size: "medium", onChange: onSearchTextChange, placeholder: placeholder, testId: testId })),
            React.createElement(Divider, null))),
        React.createElement(ChecklistContainer, Object.assign({}, checklistContainerProps, { t: t, hasAvatar: hasAvatar, options: filteredOptions, value: selectedValue, noResultLabel: noResultLabel, onChange: (newValue) => {
                if (isConfirmation) {
                    setSelectedValue(newValue);
                }
                else {
                    onChange(newValue);
                }
            }, allOptionLabel: allOptionLabel, allOptionPrefix: allOptionPrefix, showAllOption: showAllOption, loader: loader, checklistContainerClassName: checklistContainerClassName, searchText: searchText, isMatchingTextEnabled: isMatchingTextEnabled, checklistContainerId: checklistContainerId, testId: getTestId({
                testId: testId,
                appendText: "item",
            }) })),
        isConfirmation && (React.createElement("div", { className: confirmationButtonsContainer },
            React.createElement(Button, { onClick: onSecondaryButtonClick, variant: "outlined", className: "mr-4", isFullWidth: true, testId: getTestId({ testId, appendText: "secondary" }) }, secondaryButtonLabel),
            React.createElement(Button, { onClick: onPrimaryButtonClick, variant: "progressive", isFullWidth: true, disabled: selectedValue.length < 1, testId: getTestId({ testId, appendText: "primary" }) }, primaryButtonLabel)))));
});
ChecklistOverlay.displayName = "ChecklistOverlay";
//# sourceMappingURL=ChecklistOverlay.js.map
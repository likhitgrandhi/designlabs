import React, { useMemo, isValidElement } from "react";
import { Checkbox } from "../../Checkbox";
import { noop, getTestId } from "../../../Utils/commonHelpers";
import { Divider } from "../../../components/Divider";
import { MatchingText } from "../../../components/MatchingText";
import { Avatar } from "../../Avatar";
import cx from "classnames";
import { ConditionalWrapper } from "../../../Utils/commonHelpers";
import { Tooltip } from "../../Tooltip";
const checklistContainerStyle = {
    maxHeight: 288,
};
function ChecklistContainer(props) {
    const t = props.t;
    const { options = [], value, allOptionLabel = t("all"), showAllOption = false, loader, onChange = noop, noResultLabel = t("no_result"), checklistContainerClassName, searchText, isMatchingTextEnabled, allOptionPrefix, testId, checklistContainerId, } = props;
    const getEnabledOptions = () => {
        let optionsValueArr = [];
        options.forEach((option) => {
            //filtering out the disabled options
            if (!option.disabled) {
                if (option.options && option.options.length > 0) {
                    optionsValueArr.push(...option.options
                        .filter((childOption) => !childOption.disabled)
                        .map((childOption) => childOption.value));
                }
                else if (!option.isDivider) {
                    optionsValueArr.push(option.value);
                }
            }
        });
        return optionsValueArr;
    };
    const enabledOptions = useMemo(() => getEnabledOptions(), [options]);
    const onCheckboxClick = (value, e) => {
        let updatedValue = [...props.value];
        if (e.target.checked) {
            // add the currentCheckbox in the updatedValue array
            updatedValue.push(value);
        }
        else {
            // remove from the updatedValue array
            updatedValue = updatedValue.filter((val) => val !== value);
        }
        onChange(updatedValue);
    };
    const onAllCheckboxClick = (e) => {
        if (value.length !== enabledOptions.length) {
            // There is at least one checkbox that is not checked
            onChange(enabledOptions);
        }
        else {
            onChange([]);
        }
    };
    const getChecklistItem = (option, index, nextOption) => {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
        if (option.isDivider)
            return React.createElement(Divider, { key: option.value });
        const isChecked = value.some((val) => option.value === val);
        const hasChildren = !!(option.options && option.options.length > 0);
        const checkedChildOptions = (_b = (_a = option.options) === null || _a === void 0 ? void 0 : _a.reduce((acc, childOption) => {
            const isChildOptionChecked = value.some((val) => val === childOption.value);
            isChildOptionChecked && acc.push(childOption.value);
            return acc;
        }, [])) !== null && _b !== void 0 ? _b : [];
        const disabledChildOptions = (_d = (_c = option.options) === null || _c === void 0 ? void 0 : _c.filter((childOption) => childOption.disabled)) !== null && _d !== void 0 ? _d : [];
        const childrenValues = (_f = (_e = option.options) === null || _e === void 0 ? void 0 : _e.filter((childOptions) => !childOptions.disabled).map((childOption) => childOption.value)) !== null && _f !== void 0 ? _f : [];
        const isGroupLabelChecklistItemChecked = hasChildren &&
            checkedChildOptions.length + (disabledChildOptions === null || disabledChildOptions === void 0 ? void 0 : disabledChildOptions.length) ===
                ((_g = option.options) === null || _g === void 0 ? void 0 : _g.length);
        const isGroupLabelChecklistItemIndeterminate = hasChildren &&
            checkedChildOptions.length + (disabledChildOptions === null || disabledChildOptions === void 0 ? void 0 : disabledChildOptions.length) <
                ((_j = (_h = option.options) === null || _h === void 0 ? void 0 : _h.length) !== null && _j !== void 0 ? _j : 0) &&
            checkedChildOptions.length > 0;
        const onGroupLabelChecklistItemClick = () => {
            var _a, _b;
            const valueWithoutCheckedChildren = value.filter((val) => !checkedChildOptions.find((checkedChild) => checkedChild === val));
            if (checkedChildOptions.length + (disabledChildOptions === null || disabledChildOptions === void 0 ? void 0 : disabledChildOptions.length) <
                ((_b = (_a = option.options) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0)) {
                // There is at least one checkbox that is not checked in the group
                onChange([...valueWithoutCheckedChildren, ...childrenValues]);
            }
            else {
                onChange([...valueWithoutCheckedChildren]);
            }
        };
        const isPrefixElementPresent = options.some((option) => {
            var _a, _b;
            return option.prefixElement ||
                ((_a = option.options) === null || _a === void 0 ? void 0 : _a.length) ||
                ((_b = option === null || option === void 0 ? void 0 : option.options) === null || _b === void 0 ? void 0 : _b.some((childOption) => childOption.prefixElement));
        });
        return hasChildren ? (React.createElement(React.Fragment, { key: option.value },
            React.createElement(ChecklistItem, { isChecked: isGroupLabelChecklistItemChecked, onChange: onGroupLabelChecklistItemClick, isIndeterminate: isGroupLabelChecklistItemIndeterminate, option: option, isGroupLabelChecklistItem: true, isPrefixElementPresent: true, testId: testId }), (_k = option.options) === null || _k === void 0 ? void 0 :
            _k.map((childOption) => {
                const isChecked = value.some((val) => childOption.value === val);
                return (React.createElement(ChecklistItem, { key: childOption.value, isChecked: isChecked, onChange: (e) => {
                        onCheckboxClick(childOption.value, e);
                    }, option: childOption, searchText: searchText, isMatchingTextEnabled: isMatchingTextEnabled, isPrefixElementPresent: true, testId: testId }));
            }),
            index !== options.length - 1 && React.createElement(Divider, null))) : (React.createElement(ChecklistItem, { key: option.value, isChecked: isChecked, onChange: (e) => {
                onCheckboxClick(option.value, e);
            }, option: option, searchText: searchText, isMatchingTextEnabled: isMatchingTextEnabled, isPrefixElementPresent: isPrefixElementPresent, testId: testId, nextOption: nextOption }));
    };
    const getChecklistItemList = () => {
        const optionsList = options.map((option, index) => {
            return getChecklistItem(option, index, options[index + 1] ? options[index + 1] : null);
        });
        if (showAllOption && searchText === "") {
            const isAllChecked = enabledOptions.length === value.length && value.length !== 0;
            const isIndeterminate = value.length > 0 && enabledOptions.length > value.length;
            const isPrefixElementPresent = options.some((option) => {
                var _a;
                return option.prefixElement ||
                    ((_a = option === null || option === void 0 ? void 0 : option.options) === null || _a === void 0 ? void 0 : _a.some((childOption) => childOption.prefixElement));
            });
            const isGroupedOptionPresent = options.some((option) => { var _a; return (_a = option.options) === null || _a === void 0 ? void 0 : _a.length; });
            const _allOptionPrefixElement = isPrefixElementPresent
                ? allOptionPrefix !== null && allOptionPrefix !== void 0 ? allOptionPrefix : (React.createElement(Avatar, { size: "small", iconType: "group", color: "violet", shade: "light" }))
                : undefined;
            const allOptionItem = (React.createElement(ChecklistItem, { key: "all", isChecked: isAllChecked, onChange: onAllCheckboxClick, isIndeterminate: isIndeterminate, option: {
                    label: allOptionLabel,
                    value: "all",
                    disabled: enabledOptions.length === 0,
                    prefixElement: _allOptionPrefixElement,
                }, isPrefixElementPresent: isPrefixElementPresent || isGroupedOptionPresent, testId: testId }));
            return [allOptionItem].concat(optionsList);
        }
        return optionsList;
    };
    const isValidLoader = isValidElement(loader);
    const checklistContainerClasses = cx("overflow-auto max-h-72 text-left", {
        "flex items-center justify-center": options.length === 0,
    }, checklistContainerClassName);
    const noResultLabelClasses = cx("text-subtitle-2 py-3 px-4 text-textSubtle empty:px-0");
    return (React.createElement("div", { style: checklistContainerStyle, className: checklistContainerClasses, id: checklistContainerId },
        options.length > 0 ? (React.createElement(React.Fragment, null, getChecklistItemList())) : (!isValidLoader && (React.createElement("div", { className: noResultLabelClasses }, noResultLabel))),
        isValidLoader && React.createElement("div", { className: "flex justify-center" }, loader)));
}
const ChecklistItem = ({ option, isChecked, onChange, isIndeterminate = false, searchText = "", isMatchingTextEnabled, isGroupLabelChecklistItem = false, isPrefixElementPresent = false, testId, nextOption, }) => {
    var _a;
    const { prefixElement, disabled = false, isArchived, subText } = option;
    const label = isMatchingTextEnabled ? (React.createElement(MatchingText, { searchText: searchText, text: (_a = option.label) !== null && _a !== void 0 ? _a : "" })) : (option.label);
    const checkboxClasses = cx("py-3 px-4", "checklist-dropdown-label", isArchived ? "archived border-borderSubtle border-t-1" : "", isArchived && !disabled ? "hover:archived-hover" : "", disabled ? "bg-surfaceDisabled" : "hover:bg-surfaceHover", {
        "justify-between flex-row-reverse": isPrefixElementPresent || prefixElement,
        "border-b-1": isArchived && (nextOption === null || !(nextOption === null || nextOption === void 0 ? void 0 : nextOption.isArchived)),
    });
    const checkboxLabelClasses = cx({
        "pl-0": isPrefixElementPresent || prefixElement,
    });
    const checkboxLabelTextClasses = cx(isGroupLabelChecklistItem ? "text-label-2" : "text-body-1", disabled
        ? "text-textDisabled"
        : isGroupLabelChecklistItem
            ? "text-textDefault"
            : "text-textSubtle group-hover:text-textDefault");
    const subTextClasses = cx("text-body-3", "mt-1", "block");
    return (React.createElement(ConditionalWrapper, { condition: option.disabled && option.disabledTooltip ? true : false, wrapper: (children) => (React.createElement(Tooltip, { align: { offset: [50, 0] }, placement: "bottomLeft", tooltip: option.disabledTooltip }, children)) },
        React.createElement(Checkbox, { disabled: disabled, labelClassName: checkboxLabelClasses, checkboxWrapperClassName: checkboxClasses, isChecked: isChecked, isIndeterminate: isIndeterminate, onChange: onChange, size: "xx-small", testId: getTestId({ testId, appendText: option.value }) },
            React.createElement("span", { className: "flex items-center" },
                prefixElement,
                React.createElement("span", null,
                    React.createElement("div", { dir: "auto", className: `${prefixElement ? "pl-3" : ""} ${checkboxLabelTextClasses}` }, label),
                    subText && (React.createElement("div", { dir: "auto", className: `${prefixElement ? "pl-3" : ""} ${subTextClasses}` }, subText)))))));
};
export { ChecklistContainer };
//# sourceMappingURL=ChecklistContainer.js.map
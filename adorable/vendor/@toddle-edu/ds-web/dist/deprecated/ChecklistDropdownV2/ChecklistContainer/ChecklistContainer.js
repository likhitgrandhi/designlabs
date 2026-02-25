import React, { isValidElement, useMemo, useRef } from "react";
import { Checkbox } from "../../Checkbox";
import { Divider } from "../../../components/Divider";
import { MatchingText } from "../../../components/MatchingText";
import { Avatar } from "../../Avatar";
import cx from "classnames";
import { ConditionalWrapper, noop, getTestId, } from "../../../Utils/commonHelpers";
import { Tooltip } from "../../Tooltip";
import { useTextWrappingDetection } from "../../../hooks/useTextWrappingDetection";
import { useChecklistContext } from "../Context/ChecklistContext";
import { DropdownItemTextClassesMap, DropdownSubTextSizeMap, NoResultDescriptionSizeMap, NoResultTextSizeMap, } from "../../../components/Dropdown/commonStyles";
import { SearchOutlined } from "@toddle-edu/ds-icons";
import useTooltipVisibilityObserver from "../../../hooks/useTooltipVisibilityObserver";
const checklistContainerStyle = {
    maxHeight: 288,
};
const ChecklistDropdownMenuToPrefixSizeMap = {
    small: "xxx-small",
    medium: "xx-small",
    large: "x-small",
};
// if set to true, the checkbox will be placed to the left even if prefix element is present
const ALWAYS_PIN_CHECKBOX_TO_LEFT = false;
function ChecklistContainer(props) {
    const t = props.t;
    const { options = [], value, allOptionLabel = t("all"), showAllOption = false, loader, onChange = noop, noResultLabel = t("no_result"), checklistContainerClassName, searchText, isMatchingTextEnabled, allOptionPrefix, hasMultilineOptions = false, testId, checklistContainerId, noResultDescription, } = props;
    const checklistContextConsumer = useChecklistContext();
    const { menuSize } = checklistContextConsumer;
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
    const selectedEnabledOptions = useMemo(() => value.filter((val) => enabledOptions.includes(val)), [value, enabledOptions]);
    const disabledSelectedOptions = useMemo(() => value.filter((val) => !enabledOptions.includes(val)), [value, enabledOptions]);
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
        const allEnabledOptionsSelected = selectedEnabledOptions.length === enabledOptions.length;
        // If all enabled options are selected, deselect them; otherwise select all
        const newValue = allEnabledOptionsSelected
            ? disabledSelectedOptions
            : [...disabledSelectedOptions, ...enabledOptions];
        onChange(newValue);
    };
    const getChecklistItem = (option, index, nextOption) => {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
        if (option.isDivider)
            return React.createElement(Divider, { key: option.value, dsVersion: "2.0" });
        const isChecked = value.some((val) => option.value === val);
        const hasChildren = !!(option.options && option.options.length > 0);
        const checkedChildOptions = (_b = (_a = option.options) === null || _a === void 0 ? void 0 : _a.reduce((acc, childOption) => {
            const isChildOptionChecked = value.some((val) => val === childOption.value);
            isChildOptionChecked && acc.push(childOption.value);
            return acc;
        }, [])) !== null && _b !== void 0 ? _b : [];
        const disabledChildOptions = (_d = (_c = option.options) === null || _c === void 0 ? void 0 : _c.filter((childOption) => childOption.disabled)) !== null && _d !== void 0 ? _d : [];
        const childrenValues = (_f = (_e = option.options) === null || _e === void 0 ? void 0 : _e.filter((childOptions) => !childOptions.disabled).map((childOption) => childOption.value)) !== null && _f !== void 0 ? _f : [];
        // Check if all children are disabled
        const areAllChildrenDisabled = hasChildren &&
            disabledChildOptions.length === ((_h = (_g = option.options) === null || _g === void 0 ? void 0 : _g.length) !== null && _h !== void 0 ? _h : 0);
        const isGroupLabelChecklistItemChecked = hasChildren &&
            !areAllChildrenDisabled &&
            checkedChildOptions.length + (disabledChildOptions === null || disabledChildOptions === void 0 ? void 0 : disabledChildOptions.length) ===
                ((_j = option.options) === null || _j === void 0 ? void 0 : _j.length);
        const isGroupLabelChecklistItemIndeterminate = hasChildren &&
            !areAllChildrenDisabled &&
            checkedChildOptions.length + (disabledChildOptions === null || disabledChildOptions === void 0 ? void 0 : disabledChildOptions.length) <
                ((_l = (_k = option.options) === null || _k === void 0 ? void 0 : _k.length) !== null && _l !== void 0 ? _l : 0) &&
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
            React.createElement(ChecklistItem, { isChecked: isGroupLabelChecklistItemChecked, onChange: onGroupLabelChecklistItemClick, isIndeterminate: isGroupLabelChecklistItemIndeterminate, option: Object.assign(Object.assign({}, option), { disabled: areAllChildrenDisabled }), isGroupLabelChecklistItem: true, isPrefixElementPresent: true, testId: testId, hasMultilineOptions: hasMultilineOptions }), (_m = option.options) === null || _m === void 0 ? void 0 :
            _m.map((childOption) => {
                const isChecked = value.some((val) => childOption.value === val);
                return (React.createElement(ChecklistItem, { key: childOption.value, isChecked: isChecked, onChange: (e) => {
                        onCheckboxClick(childOption.value, e);
                    }, option: childOption, searchText: searchText, isMatchingTextEnabled: isMatchingTextEnabled, isPrefixElementPresent: true, testId: testId, hasMultilineOptions: hasMultilineOptions }));
            }),
            index !== options.length - 1 && React.createElement(Divider, { dsVersion: "2.0" }))) : (React.createElement(ChecklistItem, { key: option.value, isChecked: isChecked, onChange: (e) => {
                onCheckboxClick(option.value, e);
            }, option: option, searchText: searchText, isMatchingTextEnabled: isMatchingTextEnabled, isPrefixElementPresent: isPrefixElementPresent, testId: testId, nextOption: nextOption, hasMultilineOptions: hasMultilineOptions }));
    };
    const getChecklistItemList = () => {
        const optionsList = options.map((option, index) => {
            return getChecklistItem(option, index, options[index + 1] ? options[index + 1] : null);
        });
        if (showAllOption && searchText === "") {
            const isAllChecked = enabledOptions.length === selectedEnabledOptions.length &&
                enabledOptions.length !== 0;
            const isIndeterminate = selectedEnabledOptions.length > 0 &&
                enabledOptions.length > selectedEnabledOptions.length;
            const isPrefixElementPresent = options.some((option) => {
                var _a;
                return option.prefixElement ||
                    ((_a = option === null || option === void 0 ? void 0 : option.options) === null || _a === void 0 ? void 0 : _a.some((childOption) => childOption.prefixElement));
            });
            const isGroupedOptionPresent = options.some((option) => { var _a; return (_a = option.options) === null || _a === void 0 ? void 0 : _a.length; });
            const _allOptionPrefixElement = isPrefixElementPresent
                ? allOptionPrefix !== null && allOptionPrefix !== void 0 ? allOptionPrefix : (React.createElement(Avatar, { size: ChecklistDropdownMenuToPrefixSizeMap[menuSize], iconType: "group", color: "violet", dsVersion: "2.0" }))
                : undefined;
            const checkNextItemPrefixSize = () => {
                for (const option of options) {
                    const { isDivider, options, iconSize, subText } = option;
                    if (isDivider)
                        continue;
                    if (!options || options.length === 0) {
                        if (iconSize)
                            return iconSize;
                        if (subText)
                            return "large";
                        return "small";
                    }
                    for (const childOption of options) {
                        const { isDivider, iconSize, subText } = childOption;
                        if (isDivider)
                            continue;
                        if (iconSize)
                            return iconSize;
                        if (subText)
                            return "large";
                        return "small";
                    }
                }
                return "small";
            };
            const allOptionItem = (React.createElement(ChecklistItem, { key: "all", isChecked: isAllChecked, onChange: onAllCheckboxClick, isIndeterminate: isIndeterminate, option: {
                    label: allOptionLabel,
                    value: "all",
                    disabled: enabledOptions.length === 0,
                    prefixElement: _allOptionPrefixElement,
                    iconSize: checkNextItemPrefixSize(),
                }, isPrefixElementPresent: isPrefixElementPresent || isGroupedOptionPresent, testId: testId, hasMultilineOptions: false }));
            return [allOptionItem].concat(optionsList);
        }
        return optionsList;
    };
    const isValidLoader = isValidElement(loader);
    const checklistContainerClasses = cx("overflow-auto max-h-72 text-left", {
        "flex items-center justify-center": options.length === 0,
    }, checklistContainerClassName);
    const noResultWrapperClasses = "flex flex-col justify-center items-center w-full text-center px-4 h-40 gap-2 text-secondary";
    return (React.createElement("div", { style: checklistContainerStyle, className: checklistContainerClasses, id: checklistContainerId },
        options.length > 0 ? (React.createElement(React.Fragment, null, getChecklistItemList())) : (!isValidLoader && (React.createElement("div", { className: noResultWrapperClasses },
            React.createElement(SearchOutlined, { variant: "subtle" }),
            React.createElement("div", { className: cx("flex flex-col max-w-[320px]") },
                React.createElement("div", { className: NoResultTextSizeMap[menuSize] }, noResultLabel),
                React.createElement("div", { className: NoResultDescriptionSizeMap[menuSize] }, noResultDescription))))),
        isValidLoader && React.createElement("div", { className: "flex justify-center" }, loader)));
}
const ChecklistItemGroupClassMap = {
    small: "text-label-s",
    medium: "text-label",
    large: "text-label-l",
};
const GroupLabelPaddingMap = {
    small: "pt-2 pb-1",
    medium: "pt-2 pb-1",
    large: "pt-2 pb-1",
};
const ChecklistItemPaddingMap = {
    small: "py-1.5",
    medium: "py-2",
    large: "py-2.5",
};
const ChecklistItem = ({ option, isChecked, onChange, isIndeterminate = false, searchText = "", isMatchingTextEnabled, isGroupLabelChecklistItem = false, isPrefixElementPresent = false, testId, nextOption, hasMultilineOptions = false, }) => {
    var _a;
    const { prefixElement, disabled = false, isArchived, subText, iconSize, labelSuffix, } = option;
    const computedIconSize = iconSize !== null && iconSize !== void 0 ? iconSize : (subText && subText.length > 0 ? "large" : "small");
    const labelRef = useRef(null);
    const subTextRef = useRef(null);
    const isLabelTextWrapping = useTextWrappingDetection(labelRef, hasMultilineOptions, [option.label, searchText, hasMultilineOptions]);
    const showTooltipOnTitle = useTooltipVisibilityObserver({
        elementRef: labelRef,
        dependencies: [option.label, option.subText, hasMultilineOptions],
    });
    const showTooltipOnSubText = useTooltipVisibilityObserver({
        elementRef: subTextRef,
        dependencies: [option.label, option.subText, hasMultilineOptions],
    });
    const checklistContextConsumer = useChecklistContext();
    const { menuSize } = checklistContextConsumer;
    const isSubTextPresent = !!subText && subText.length > 0;
    // Check if checkbox should be center aligned based on conditions
    const shouldCenterAlignCheckbox = (() => {
        // Early returns for conditions that prevent center alignment
        if (computedIconSize !== "large")
            return false;
        if (isSubTextPresent)
            return false;
        if (hasMultilineOptions && isLabelTextWrapping)
            return false;
        // If all conditions are met, center align the checkbox
        return true;
    })();
    const label = isMatchingTextEnabled ? (React.createElement(MatchingText, { searchText: searchText, text: (_a = option.label) !== null && _a !== void 0 ? _a : "", size: menuSize })) : (option.label);
    const hasTextWrapping = hasMultilineOptions && isLabelTextWrapping;
    const shouldAlignToStart = hasTextWrapping || isSubTextPresent;
    const checkboxClasses = cx("px-4 w-full gap-2", 
    // Use text wrapping detection for alignment when hasMultilineOptions is true
    // Center align checkbox when conditions are met, otherwise align to top
    shouldCenterAlignCheckbox
        ? "items-center"
        : shouldAlignToStart
            ? "!items-start"
            : "items-center", isArchived ? "archived border-secondary border-t-1" : "", isArchived && !disabled ? "hover:archived-hover" : "", disabled ? "" : "hover:bg-surface-primary-hover", isGroupLabelChecklistItem
        ? GroupLabelPaddingMap[menuSize]
        : ChecklistItemPaddingMap[menuSize], {
        "justify-between flex-row-reverse": (isPrefixElementPresent || prefixElement) &&
            !ALWAYS_PIN_CHECKBOX_TO_LEFT,
    }, {
        "border-b-1": isArchived && (nextOption === null || !(nextOption === null || nextOption === void 0 ? void 0 : nextOption.isArchived)),
    });
    const checkboxLabelClasses = cx({
        "pl-1": (isPrefixElementPresent || prefixElement) && ALWAYS_PIN_CHECKBOX_TO_LEFT,
    });
    const checkboxLabelTextClasses = cx(isGroupLabelChecklistItem
        ? ChecklistItemGroupClassMap[menuSize]
        : DropdownItemTextClassesMap[menuSize], disabled
        ? isGroupLabelChecklistItem
            ? "text-disabled"
            : "text-placeholder"
        : "text-primary", "max-w-[320px]");
    const labelElementClass = cx("flex", !isGroupLabelChecklistItem &&
        (prefixElement || isPrefixElementPresent) &&
        "gap-2", 
    // Use text wrapping detection for alignment when hasMultilineOptions is true
    hasMultilineOptions && isLabelTextWrapping
        ? "items-start"
        : isSubTextPresent
            ? "items-start"
            : "items-center");
    const checklistItemLabelClasses = cx(checkboxLabelTextClasses, !hasMultilineOptions && "truncate");
    const subTextClasses = cx("block", DropdownSubTextSizeMap[menuSize], disabled
        ? isGroupLabelChecklistItem
            ? "text-disabled"
            : "text-placeholder"
        : "text-secondary", !hasMultilineOptions && "truncate");
    const _prefixElement = (() => {
        if (!isValidElement(prefixElement))
            return undefined;
        return prefixElement;
    })();
    const isPrefixElementAvatar = _prefixElement && _prefixElement.type.displayName === "Avatar";
    const shouldApplyBackground = computedIconSize === "large";
    const prefixElementClasses = cx("inline-flex", {
        "p-2 rounded-2 bg-surface-secondary-enabled": !isPrefixElementAvatar && menuSize === "medium" && shouldApplyBackground,
    });
    //changing the size of prefix element(if avatar) for medium size only, large & small sizes had inconsistencies and are not affected by this change
    const getPrefixElementSize = () => {
        if (!_prefixElement)
            return;
        if (menuSize === "medium" && isPrefixElementAvatar) {
            return computedIconSize === "large" ? "medium" : "xx-small";
        }
        return ChecklistDropdownMenuToPrefixSizeMap[menuSize];
    };
    const renderPrefixElement = () => {
        if (!_prefixElement)
            return;
        const clonedPrefixElement = React.cloneElement(_prefixElement, {
            size: getPrefixElementSize(),
        });
        return React.createElement("div", { className: prefixElementClasses }, clonedPrefixElement);
    };
    const isValidLabelSuffix = isValidElement(labelSuffix);
    const conditionalWrapperClasses = cx("flex gap-1", 
    // Use center alignment when conditions are met, otherwise use original logic
    hasMultilineOptions && isLabelTextWrapping ? "items-start" : "items-center");
    return (React.createElement(ConditionalWrapper, { condition: option.disabled && option.disabledTooltip ? true : false, wrapper: (children) => (React.createElement(Tooltip, { align: { offset: [50, 0] }, placement: "bottomLeft", tooltip: option.disabledTooltip, dsVersion: "2.0" }, children)) },
        React.createElement(Checkbox, { disabled: disabled, labelClassName: checkboxLabelClasses, checkboxWrapperClassName: checkboxClasses, isChecked: isChecked, isIndeterminate: isIndeterminate, onChange: onChange, size: checklistContextConsumer.menuSize, testId: getTestId({ testId, appendText: option.value }), dsVersion: "2.0" },
            React.createElement("span", { className: labelElementClass },
                renderPrefixElement(),
                React.createElement("span", { className: "max-w-[320px] w-full" },
                    React.createElement(ConditionalWrapper, { condition: isValidLabelSuffix, wrapper: (children) => (React.createElement("span", { className: conditionalWrapperClasses }, children)) },
                        React.createElement(Tooltip, { visible: !option.disabled && showTooltipOnTitle, tooltip: label, placement: "bottomLeft", overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0" },
                            React.createElement("div", { dir: "auto", ref: labelRef, className: checklistItemLabelClasses }, label)),
                        isValidLabelSuffix && labelSuffix),
                    subText && (React.createElement(Tooltip, { visible: !option.disabled && showTooltipOnSubText, tooltip: subText, placement: "bottomLeft", overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0" },
                        React.createElement("div", { dir: "auto", ref: subTextRef, className: subTextClasses }, subText))))))));
};
export { ChecklistContainer };
//# sourceMappingURL=ChecklistContainer.js.map
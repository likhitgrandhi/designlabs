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
import React, { cloneElement, forwardRef, isValidElement, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, } from "react";
import cx from "classnames";
import Select, { components, } from "react-select";
import CreatableSelect from "react-select/creatable";
import composeRefs from "@seznam/compose-react-refs";
import { CloseOutlined, CloseCircleFilled, TickLargeOutlined, CaretDownFilled, CaretUpFilled, AddCircleOutlined, SearchOutlined, } from "@toddle-edu/ds-icons";
import { elevations } from "@toddle-edu/ds-theme";
import { Tooltip } from "../../deprecated/Tooltip";
import { ConditionalWrapper, noop, getTestId, checkStringIsHTMLElement, } from "../../Utils/commonHelpers";
import { useTextWrappingDetection } from "../../hooks/useTextWrappingDetection";
import { localSearch } from "../../Utils/localSearch";
import _ from "lodash";
import { useTranslation } from "../../Utils/DSContext";
import { Tag } from "../../deprecated/Tag";
import { NoResultDescriptionSizeMap, NoResultTextSizeMap, } from "../Dropdown/commonStyles";
import { Label } from "../Label";
import { Avatar } from "../../deprecated/Avatar";
import useTooltipVisibilityObserver from "../../hooks/useTooltipVisibilityObserver";
import { MenuCheckbox } from "../Menu/MenuCheckbox";
export var SelectDropdownVariant;
(function (SelectDropdownVariant) {
    SelectDropdownVariant["OUTLINED"] = "outlined";
    SelectDropdownVariant["PLAIN"] = "plain";
})(SelectDropdownVariant || (SelectDropdownVariant = {}));
const SelectAllOptionIconSizeMap = {
    small: "xx-small",
    large: "medium",
};
const optionIconSizeMap = {
    small: "xxx-small",
    medium: "xx-small",
    large: "x-small",
};
// if set to true, the checkbox will be placed to the left even if prefix element is present
const ALWAYS_PIN_CHECKBOX_TO_LEFT = false;
const FontSizeMap = {
    small: "text-body-s",
    medium: "text-body",
    large: "text-body-l",
};
const SelectControlSizeStyleMapping = {
    small: {
        minHeight: 28,
    },
    medium: {
        minHeight: 34,
    },
    large: {
        minHeight: 44,
    },
};
const SelectControlBorderRadiusStyleMapping = {
    small: {
        borderRadius: 4,
    },
    medium: {
        borderRadius: 6,
    },
    large: {
        borderRadius: 8,
    },
};
const FontSizeValueMap = {
    small: "12px",
    medium: "14px",
    large: "16px",
};
const headingPaddingMap = {
    small: "py-1.5 px-4 ",
    medium: "py-2 px-4",
    large: "py-2.5 px-4",
};
const headingLabelFontSizeMap = {
    small: "text-label-s",
    medium: "text-label",
    large: "text-label-l",
};
const subtextFontSizeMap = {
    small: "text-body-xs",
    medium: "text-body-s",
    large: "text-body",
};
const archivedOptionBackground = `repeating-linear-gradient(
    45deg,
    transparent,
    transparent 16px,
    #dbdbdb 15px,
    #dbdbdb 17px
  )`;
const archivedTagBackground = `repeating-linear-gradient(
    45deg,
    transparent,
    transparent 8px,
    #ebebeb 7px,
    #ebebeb 9px
  )`;
const ValuecontainerPaddingMap = {
    multi: {
        small: "2px",
        medium: "3px",
        large: "4px",
    },
    none: {
        small: "6px 4px",
        medium: "7px 6px",
        large: "10px 8px",
    },
};
const LineHeightMap = {
    small: "16px",
    medium: "20px",
    large: "24px",
};
const customStyles = {
    option: (base, state) => {
        const { size, lastHoveredElement } = state.selectProps;
        const menuOptionPaddingMap = {
            small: "6px 16px",
            medium: "8px 16px",
            large: "10px 16px",
        };
        // Check if this option is the last hovered element
        const isThisOptionHovered = (lastHoveredElement === null || lastHoveredElement === void 0 ? void 0 : lastHoveredElement.type) === "option" &&
            (lastHoveredElement === null || lastHoveredElement === void 0 ? void 0 : lastHoveredElement.id) === state.data.value;
        // Check if this option is focused (for keyboard navigation)
        const isThisOptionFocused = state.isFocused;
        // Prioritize hover state over focus state for visual feedback
        // If we have an active hover on any option, only that option shows hover styles
        // Otherwise, show focus styles for keyboard navigation
        const hasActiveHover = lastHoveredElement !== null;
        const shouldShowHighlight = hasActiveHover
            ? isThisOptionHovered
            : isThisOptionFocused;
        return Object.assign(Object.assign({}, base), { display: "flex", alignItems: "center", gap: "8px", padding: menuOptionPaddingMap[size], backgroundColor: state.data.value === state.data.isArchived
                ? state.isDisabled
                    ? "var(--surface-primary-enabled)"
                    : getOptionBackgroundColor(state.isDisabled, shouldShowHighlight, state.data.isArchived, state.data.__isNew__)
                : getOptionBackgroundColor(state.isDisabled, shouldShowHighlight, state.data.isArchived, state.data.__isNew__), backgroundImage: state.data.isArchived ? archivedOptionBackground : "", borderTop: state.data.isArchived
                ? `1px solid var(--border-secondary)`
                : ``, borderBottom: state.data.isArchived
                ? `1px solid var(--border-secondary)`
                : ``, cursor: state.isDisabled ? "not-allowed" : "pointer", color: state.isDisabled ? "var(--text-disabled)" : "var(--text-primary)", ":hover": state.data.isArchived
                ? {
                    backgroundImage: !state.isDisabled ? archivedOptionBackground : "",
                    color: state.isDisabled
                        ? "var(--text-disabled)"
                        : "var(--text-primary)",
                    backgroundColor: state.isDisabled
                        ? ""
                        : "var(--surface-primary-hover)",
                }
                : {
                    backgroundColor: state.isDisabled && !state.isFocused
                        ? "var(--surface-primary-enabled)"
                        : "var(--surface-primary-hover)",
                    color: state.isDisabled
                        ? "var(--text-disabled)"
                        : "var(--text-primary)",
                } });
    },
    menuList: (base, state) => {
        const { staticOption, size } = state.selectProps;
        const menuListPaddingMap = {
            small: "4px",
            medium: "6px",
            large: "8px",
        };
        return Object.assign(Object.assign(Object.assign({}, base), elevations["elevation-2B"]), { borderRadius: "8px", padding: staticOption
                ? `${menuListPaddingMap[size]} 0 0`
                : `${menuListPaddingMap[size]} 0`, border: `1px solid var(--border-secondary)` });
    },
    menuPortal: (base, state) => (Object.assign(Object.assign({}, base), { zIndex: 1150, minWidth: "92px" })),
    multiValue: (base, state) => {
        const { showOverflowingTagsCount, size, tagType, } = state.selectProps;
        const multiValueHeightMap = {
            small: "20px",
            medium: "22px",
            large: "28px",
        };
        const multivalueRadiusMap = {
            small: "3px ",
            medium: "4px",
            large: "6px",
        };
        const backgroundColorMap = {
            filled: "var(--tag-background-neutral-default)",
            outlined: undefined,
        };
        return Object.assign(Object.assign(Object.assign({}, base), { display: "flex", backgroundColor: backgroundColorMap[tagType], margin: ValuecontainerPaddingMap["multi"][size], height: multiValueHeightMap[size], fontSize: FontSizeValueMap[size], alignItems: "center", backgroundImage: state.data.isArchived ? archivedTagBackground : "", borderRadius: multivalueRadiusMap[size] }), (showOverflowingTagsCount
            ? {
                maxWidth: "96px",
                minWidth: "unset",
            }
            : {
                maxWidth: "calc(100% - 12px)",
            }));
    },
    multiValueLabel: (base, state) => (Object.assign(Object.assign({}, base), { color: "var(--tag-foreground-neutral)", fontSize: FontSizeValueMap[state.selectProps.size], padding: "0px!important" })),
    multiValueRemove: (base, state) => {
        return {
            display: "none",
        };
    },
    container: (base, state) => (Object.assign(Object.assign({}, base), { minWidth: 0, width: "100%", pointerEvents: "inherit" })),
    control: (base, state) => {
        let borderColor;
        let borderWidth;
        const isPlainVariant = state.selectProps.variant === SelectDropdownVariant.PLAIN;
        if (state.isDisabled) {
            borderColor = "var(--border-secondary)";
        }
        else if (state.selectProps.error) {
            borderColor = "var(--border-semantic-error)";
        }
        else if (state.selectProps.showWarning) {
            borderColor = "var(--border-semantic-warning)";
        }
        else if (state.isFocused) {
            borderColor = "var(--border-active)";
        }
        else {
            borderColor = "var(--border-secondary)";
        }
        const borderColorOnHover = (() => {
            const { isDisabled, isFocused, selectProps } = state;
            const { error, showWarning } = selectProps;
            if (isDisabled)
                return "var(--border-secondary)";
            if (error)
                return "var(--border-semantic-error)";
            if (showWarning)
                return "var(--border-semantic-warning)";
            if (isFocused)
                return "var(--border-active)";
            return "var(--border-hover)";
        })();
        const isBorderVisible = () => {
            const { selectProps, isDisabled } = state;
            const { error, showWarning } = selectProps;
            if (isPlainVariant && isDisabled) {
                return false;
            }
            if (isPlainVariant && !error && !showWarning) {
                return false;
            }
            return true;
        };
        //Custom border width for plain variant
        if (!isPlainVariant) {
            borderWidth = "1px 1px 1px 1px";
        }
        else if (isPlainVariant && isBorderVisible()) {
            borderWidth = "0 0 1px 0";
        }
        else {
            borderWidth = "0 0 0 0";
        }
        return Object.assign(Object.assign(Object.assign({}, base), SelectControlSizeStyleMapping[state.selectProps.size]), { fontWeight: 500, maxHeight: "200px", overflow: "auto", cursor: state.selectProps.isDisabled ? "not-allowed" : "default", borderWidth, borderRadius: isPlainVariant && isBorderVisible()
                ? 0
                : SelectControlBorderRadiusStyleMapping[state.selectProps.size]
                    .borderRadius, borderColor, boxShadow: "none", backgroundColor: state.selectProps.isDisabled
                ? "var(--surface-primary-disabled)"
                : "var(--surface-primary-enabled)", ":hover": {
                borderColor: borderColorOnHover,
                backgroundColor: isPlainVariant &&
                    !state.selectProps.error &&
                    !state.selectProps.showWarning &&
                    !state.selectProps.isDisabled
                    ? "var(--surface-primary-hover)"
                    : "",
            }, ":focus-within": {
                backgroundColor: isPlainVariant &&
                    !state.selectProps.error &&
                    !state.selectProps.showWarning
                    ? "var(--surface-primary-active)"
                    : "",
            } });
    },
    valueContainer: (base, state) => {
        const { isMulti } = state;
        const { showOverflowingTagsCount, size } = state.selectProps;
        const isEmptyMultiContainer = state.getValue().length === 0;
        return Object.assign(Object.assign(Object.assign(Object.assign({}, base), { padding: ValuecontainerPaddingMap[isMulti && !isEmptyMultiContainer ? "multi" : "none"][size], paddingLeft: !isMulti && "0px" }), (showOverflowingTagsCount && {
            flexWrap: "nowrap",
            overflow: "auto",
        })), { lineHeight: (() => {
                const size = state.selectProps.size;
                if (size === "small")
                    return "16px";
                else if (size === "medium")
                    return "20px";
                else
                    return "24px";
            })() });
    },
    input: (base, state) => {
        const { size } = state.selectProps;
        return Object.assign(Object.assign({}, base), { 
            //to remove default 2px padding of cursor
            margin: "0px 2px", paddingBottom: "0px", paddingTop: "0px", fontWeight: "500", fontSize: FontSizeValueMap[size], lineHeight: LineHeightMap[size] });
    },
    placeholder: (base, state) => (Object.assign(Object.assign({}, base), { width: "100%", display: "flex" })),
    indicatorSeparator: (base, state) => (Object.assign(Object.assign({}, base), { display: "none" })),
    dropdownIndicator: (base, state) => {
        const { size } = state.selectProps;
        let display;
        if (state.hasValue && state.selectProps.isClearable)
            display = "none";
        else
            display = "flex";
        const dropdownIndicatorsMarginMap = {
            small: "8px",
            medium: "10px",
            large: "12px",
        };
        return Object.assign(Object.assign({}, base), { display, alignItems: "center", padding: 0, marginRight: dropdownIndicatorsMarginMap[size] });
    },
    indicatorsContainer: (base, state) => {
        const { isDisabled } = state;
        return Object.assign(Object.assign({}, base), { display: state.selectProps.hideDropdownIndicator ? "none" : "flex", height: SelectControlSizeStyleMapping[state.selectProps.size].minHeight, position: "sticky", top: "0px", cursor: isDisabled ? "not-allowed" : "pointer" });
    },
    clearIndicator: (base, state) => {
        const { size } = state.selectProps;
        const clearIdicatorRightMarginMap = {
            large: "12px",
            medium: "10px",
            small: "8px",
        };
        return Object.assign(Object.assign({}, base), { padding: 0, marginRight: clearIdicatorRightMarginMap[size], cursor: "pointer", display: state.hasValue ? "flex" : "none" });
    },
    noOptionsMessage: (base, state) => {
        const { size, noOptionsVariant, } = state.selectProps;
        const textAlignStyle = noOptionsVariant === "inline" ? { textAlign: "left" } : {};
        return Object.assign(Object.assign(Object.assign({}, base), { color: "var(--text-secondary)", fontWeight: "600", fontSize: FontSizeValueMap[size], lineHeight: LineHeightMap[size], padding: 0 }), textAlignStyle);
    },
};
const SelectSizeValueIconMapping = {
    small: "xxx-small",
    medium: "xx-small",
    large: "x-small",
};
const valueContainerStyleMap = {
    small: "pl-2",
    medium: "pl-2.5",
    large: "pl-3",
};
const noResultWrapperClasses = "flex flex-col justify-center items-center w-full text-center px-4 h-40 gap-2 text-secondary";
function SingleValue(_a) {
    var { children } = _a, props = __rest(_a, ["children"]);
    const { size, tooltipPlacement } = props.selectProps;
    const { value, customTestId, __isNew__ } = props.data;
    const labelRef = useRef(null);
    const [showTooltip, setShowTooltip] = useState(false);
    // For newly created options, display just the value instead of the formatted label
    const displayValue = __isNew__ ? value : children;
    useEffect(() => {
        if (labelRef && labelRef.current) {
            const labelElement = labelRef === null || labelRef === void 0 ? void 0 : labelRef.current;
            if (labelElement.scrollWidth > (labelElement === null || labelElement === void 0 ? void 0 : labelElement.offsetWidth)) {
                setShowTooltip(true);
            }
            else {
                setShowTooltip(false);
            }
        }
    }, [displayValue]);
    const singleValueTestId = (() => {
        if (customTestId) {
            return getTestId({
                testId: customTestId,
                appendText: "selected",
            });
        }
        return getTestId({
            testId: props.selectProps.testId,
            appendText: `${value}-selected`,
        });
    })();
    return (React.createElement(components.SingleValue, Object.assign({}, props),
        React.createElement("div", { className: "flex items-center", "data-test-id": singleValueTestId },
            React.createElement(ConditionalWrapper, { condition: showTooltip, wrapper: (children) => (React.createElement(Tooltip, { placement: tooltipPlacement, overlayInnerStyle: { maxWidth: "320px" }, tooltip: React.cloneElement(children, {
                        className: "text-tooltip",
                    }), dsVersion: "2.0" }, children)) },
                React.createElement("span", { ref: labelRef, dir: "auto", className: cx("truncate", FontSizeMap[size], {
                        "text-primary": (props.hasValue && props.isDisabled) || !props.isDisabled,
                        "text-disabled": !props.hasValue && props.isDisabled,
                    }) }, displayValue)))));
}
function Option(props) {
    const { options } = props;
    const { loader, staticOption, optionToBeCreatedTextRef, size, noOptionsText, noOptionsDescription, } = props.selectProps;
    // All hooks must be at the top before any conditional returns
    const labelRef = useRef(null);
    const subtitleRef = useRef(null);
    const [showTooltip, setShowTooltip] = useState(false);
    const [showSubtitleTooltip, setShowSubtitleTooltip] = useState(false);
    // Extract data for hooks - handle case where props.data might be a React element
    const isReactElement = isValidElement(props.data);
    const dataFromProps = isReactElement ? {} : props.data;
    const { subtitle, label, icon, value, isDivider, isDisabled = false, disabledTooltip, iconSize, labelSuffix, __isNew__, customTestId, hasNextDivider, } = dataFromProps;
    let { hasMultilineOptions, iconPresentInOptions: prefixIsOccupiedByIcon, tooltipPlacement, } = props.selectProps;
    // Always call this hook - use empty values if it's a React element
    const isLabelTextWrapping = useTextWrappingDetection(labelRef, hasMultilineOptions, [label, hasMultilineOptions]);
    const hasNoOptions = staticOption && (options === null || options === void 0 ? void 0 : options.length) === 1;
    const isNewOption = __isNew__;
    useEffect(() => {
        var _a, _b;
        if (labelRef && labelRef.current) {
            const labelElement = labelRef === null || labelRef === void 0 ? void 0 : labelRef.current;
            const isLabelElementOverflowing = labelElement.scrollWidth > (labelElement === null || labelElement === void 0 ? void 0 : labelElement.offsetWidth);
            const isOptionToBeCreatedAndOverflowing = __isNew__ &&
                ((_a = optionToBeCreatedTextRef === null || optionToBeCreatedTextRef === void 0 ? void 0 : optionToBeCreatedTextRef.current) === null || _a === void 0 ? void 0 : _a.scrollWidth) >
                    ((_b = optionToBeCreatedTextRef === null || optionToBeCreatedTextRef === void 0 ? void 0 : optionToBeCreatedTextRef.current) === null || _b === void 0 ? void 0 : _b.offsetWidth);
            if (isLabelElementOverflowing || isOptionToBeCreatedAndOverflowing) {
                setShowTooltip(true);
            }
        }
    }, [label]);
    useEffect(() => {
        if (subtitleRef && subtitleRef.current) {
            const labelElement = subtitleRef === null || subtitleRef === void 0 ? void 0 : subtitleRef.current;
            if (labelElement.scrollWidth > (labelElement === null || labelElement === void 0 ? void 0 : labelElement.offsetWidth)) {
                setShowSubtitleTooltip(true);
            }
        }
    }, [subtitle]);
    const renderLoader = () => {
        if (!!loader && hasNoOptions)
            return React.createElement("div", { className: "flex justify-center align-items" }, loader);
    };
    const renderNoResultLabel = () => {
        if (hasNoOptions)
            return (React.createElement("div", { className: noResultWrapperClasses },
                React.createElement(SearchOutlined, { variant: "subtle" }),
                React.createElement("div", { className: NoResultTextSizeMap[size] }, noOptionsText),
                React.createElement("div", { className: NoResultDescriptionSizeMap[size] }, noOptionsDescription)));
    };
    // if current element is static option i.e. react-element
    // return the element as a sticky footer
    if (isReactElement) {
        const component = props.data;
        return (React.createElement(React.Fragment, null,
            renderLoader(),
            renderNoResultLabel(),
            React.createElement("div", { className: "sticky bottom-0 py-1 bg-surface-primary-enabled border-t-1 border-secondary" },
                React.createElement(components.Option, Object.assign({}, props), cloneElement(component, {
                    className: `w-full flex items-center`,
                })))));
    }
    const { isSelected, isMulti, selectProps } = props;
    const { inputValue } = selectProps;
    if (checkStringIsHTMLElement(subtitle)) {
        hasMultilineOptions = true;
    }
    // Determine alignment based on subtitle presence and text wrapping
    const hasSubtitle = !!subtitle;
    const shouldAlignToStart = hasSubtitle || (hasMultilineOptions && isLabelTextWrapping);
    const optionClasses = cx("p-4 flex justify-between", {
        "items-center": !shouldAlignToStart,
        "!items-start": shouldAlignToStart,
        "border-b-1 border-secondary": hasNextDivider && !inputValue,
    });
    const optionContainerClasses = cx("flex w-full min-w-0", {
        "items-center": !shouldAlignToStart,
        "items-start": shouldAlignToStart,
    });
    const labelFontSizeMap = {
        small: "text-body-s",
        medium: "text-body",
        large: "text-body-l",
    };
    const labelContainerClasses = cx("flex flex-col", !hasMultilineOptions && "truncate", isDisabled ? "opacity-40" : "opacity-100");
    const labelClasses = cx(labelFontSizeMap[size], !hasMultilineOptions && "truncate", "text-left");
    const subtitleClasses = cx(subtextFontSizeMap[size], "text-secondary text-left", !hasMultilineOptions && "truncate");
    // Determine the icon size based on the size prop and subtitle presence
    const computedIconSize = iconSize !== null && iconSize !== void 0 ? iconSize : (subtitle && subtitle.length > 0 ? "large" : "small");
    const shouldRenderCheckbox = isMulti && !isNewOption && value !== "select-all";
    const shouldRenderSelectAllCheckbox = isMulti && !isNewOption && value === "select-all";
    // Calculate select all checkbox state
    const getSelectAllCheckboxState = () => {
        if (!shouldRenderSelectAllCheckbox)
            return { isChecked: false, isIndeterminate: false };
        // Get the counts from the parent component's memoized calculations
        const { allOptionsCount, selectedOptionsCount } = props.selectProps;
        // Edge case: If no options exist, return unchecked state
        if (!allOptionsCount || allOptionsCount === 0) {
            return { isChecked: false, isIndeterminate: false };
        }
        const hasSelectedOptions = selectedOptionsCount > 0;
        const allOptionsSelected = selectedOptionsCount === allOptionsCount;
        // Checked: All options are selected
        // Unchecked: No options are selected
        // Indeterminate: Some options are selected but not all
        return {
            isChecked: allOptionsSelected,
            isIndeterminate: hasSelectedOptions && !allOptionsSelected,
        };
    };
    const selectAllCheckboxState = getSelectAllCheckboxState();
    const optionIconSizeMap = {
        small: "xxx-small",
        medium: "xx-small",
        large: "x-small",
    };
    // Helper function to render checkbox with consistent props
    const renderCheckbox = (checkboxProps) => (React.createElement(MenuCheckbox, { isChecked: checkboxProps.isChecked, isIndeterminate: checkboxProps.isIndeterminate, disabled: checkboxProps.disabled || isDisabled }));
    const getLabelSuffix = () => {
        const shouldRenderCheckboxAsSuffix = shouldRenderCheckbox && prefixIsOccupiedByIcon;
        const shouldRenderSelectAllCheckboxAsSuffix = shouldRenderSelectAllCheckbox && prefixIsOccupiedByIcon;
        const tickIndicatorContainerClasses = cx("flex ml-2");
        if ((shouldRenderCheckboxAsSuffix || shouldRenderSelectAllCheckboxAsSuffix) &&
            !ALWAYS_PIN_CHECKBOX_TO_LEFT) {
            return renderCheckbox({
                isChecked: shouldRenderSelectAllCheckboxAsSuffix
                    ? selectAllCheckboxState.isChecked
                    : isSelected,
                isIndeterminate: shouldRenderSelectAllCheckboxAsSuffix
                    ? selectAllCheckboxState.isIndeterminate
                    : undefined,
            });
        }
        if (!isMulti && isSelected && !isNewOption) {
            return (React.createElement("span", { className: tickIndicatorContainerClasses },
                React.createElement(TickLargeOutlined, { size: optionIconSizeMap[size], className: cx(props.isFocused ? "text-iconActive" : "text-iconSubtle", { "opacity-40": isDisabled }) })));
        }
        return "";
    };
    const labelPrefixElement = (() => {
        if (!isValidElement(icon))
            return undefined;
        return icon;
    })();
    const isLabelPrefixElementAvatar = labelPrefixElement && labelPrefixElement.type.displayName === "Avatar";
    const shouldApplyBackground = computedIconSize === "large";
    const prefixElementWrapperClasses = cx("flex mr-2", {
        "p-2 rounded-2 bg-surface-secondary-enabled": prefixIsOccupiedByIcon &&
            !isLabelPrefixElementAvatar &&
            size === "medium" &&
            shouldApplyBackground,
        "items-start": shouldAlignToStart,
        "items-center": !shouldAlignToStart,
    });
    const getLabelPrefixElementSize = () => {
        if (!labelPrefixElement)
            return;
        if (size === "medium" && isLabelPrefixElementAvatar) {
            return computedIconSize === "large" ? "medium" : "xx-small";
        }
        return optionIconSizeMap[size];
    };
    const prefixIconColor = props.isFocused ? "icon-active" : "icon-secondary";
    const getLabelPrefixElement = () => {
        // Handle when prefix is occupied by an icon
        if (prefixIsOccupiedByIcon && labelPrefixElement) {
            const _labelPrefixElement = React.cloneElement(labelPrefixElement, {
                size: getLabelPrefixElementSize(),
                className: cx({ [prefixIconColor]: !isLabelPrefixElementAvatar }, isDisabled ? "opacity-40" : "opacity-100"),
            });
            // Conditionally render Checkbox with the icon
            return (React.createElement(React.Fragment, null,
                React.createElement("div", { className: "flex items-center gap-3" },
                    (shouldRenderCheckbox || shouldRenderSelectAllCheckbox) &&
                        ALWAYS_PIN_CHECKBOX_TO_LEFT &&
                        renderCheckbox({
                            isChecked: shouldRenderSelectAllCheckbox
                                ? selectAllCheckboxState.isChecked
                                : isSelected,
                            isIndeterminate: shouldRenderSelectAllCheckbox
                                ? selectAllCheckboxState.isIndeterminate
                                : undefined,
                        }),
                    _labelPrefixElement)));
        }
        // Handle when only Checkbox should be rendered
        if (shouldRenderCheckbox && !prefixIsOccupiedByIcon) {
            return renderCheckbox({ isChecked: isSelected });
        }
        // Handle when only Select All Checkbox should be rendered
        if (shouldRenderSelectAllCheckbox && !prefixIsOccupiedByIcon) {
            return renderCheckbox({
                isChecked: selectAllCheckboxState.isChecked,
                isIndeterminate: selectAllCheckboxState.isIndeterminate,
            });
        }
        return null;
    };
    const renderLabelPrefixElement = () => {
        const prefixElement = getLabelPrefixElement();
        if (!prefixElement)
            return null;
        return React.createElement("span", { className: prefixElementWrapperClasses }, prefixElement);
    };
    const isValidLabelSuffix = isValidElement(labelSuffix);
    const conditionalWrapperClasses = cx("flex gap-1", {
        "items-start": shouldAlignToStart,
        "items-center": !shouldAlignToStart,
    });
    // If it's a divider, don't render an option, just return null
    if (isDivider) {
        return null;
    }
    return (React.createElement(Tooltip, { visible: props.isDisabled, placement: tooltipPlacement, tooltip: disabledTooltip, overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0" },
        React.createElement("div", { "data-test-id": customTestId !== null && customTestId !== void 0 ? customTestId : `${props.selectProps.testId}-${value}`, onMouseEnter: () => {
                const { lastHoveredElement, setLastHoveredElement } = props.selectProps;
                if (setLastHoveredElement) {
                    setLastHoveredElement({ type: "option", id: value || "" });
                }
            } },
            React.createElement(components.Option, Object.assign({}, props, { className: optionClasses }),
                React.createElement("div", { className: optionContainerClasses },
                    renderLabelPrefixElement(),
                    React.createElement("div", { className: labelContainerClasses },
                        React.createElement(ConditionalWrapper, { condition: isValidLabelSuffix, wrapper: (children) => (React.createElement("span", { className: conditionalWrapperClasses }, children)) },
                            React.createElement(Tooltip, { visible: showTooltip, placement: tooltipPlacement, tooltip: label, overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0" },
                                React.createElement("span", { dir: "auto", ref: labelRef, className: labelClasses }, label)),
                            isValidLabelSuffix && labelSuffix),
                        subtitle && (React.createElement(Tooltip, { visible: showSubtitleTooltip, placement: tooltipPlacement, tooltip: subtitle, overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0" },
                            React.createElement("div", { dir: "auto", ref: subtitleRef, className: subtitleClasses, dangerouslySetInnerHTML: {
                                    __html: subtitle,
                                } }))))),
                getLabelSuffix()))));
}
function ClearIndicator(props) {
    const { size, testId } = props.selectProps;
    const closeButtonSizeMap = {
        large: "x-small",
        medium: "xx-small",
        small: "xxx-small",
    };
    return (React.createElement(components.ClearIndicator, Object.assign({}, props),
        React.createElement(CloseCircleFilled, { variant: props.isFocused ? "default" : "subtle", size: closeButtonSizeMap[size], className: "group-hover/selectInput:text-hover", "data-test-id": getTestId({
                testId: testId,
                appendText: "clear-button",
            }) })));
}
function LoadingMessage(props) {
    const { loader } = props.selectProps;
    return (React.createElement("div", { className: "flex justify-center items-center", "data-test-id": "loading-message" }, loader));
}
function Group(props) {
    var _a, _b;
    const labelRef = useRef(null);
    const subtitleRef = useRef(null);
    const { children, selectProps } = props;
    const label = props.label;
    const { onChange, value: selectedValues, isMulti, size, hasMultilineOptions, tooltipPlacement, iconPresentInOptions: prefixIsOccupiedByIcon, lastHoveredElement, setLastHoveredElement, } = selectProps;
    const groupData = (_a = selectProps.options) === null || _a === void 0 ? void 0 : _a.find((group) => group.label === label);
    const subtitle = groupData === null || groupData === void 0 ? void 0 : groupData.subtitle;
    const showLabelTooltip = useTooltipVisibilityObserver({
        elementRef: labelRef,
        dependencies: [label],
    });
    const showSubTitleTooltip = useTooltipVisibilityObserver({
        elementRef: subtitleRef,
        dependencies: [subtitle],
    });
    const groupOptions = (groupData === null || groupData === void 0 ? void 0 : groupData.options) || [];
    const selectableOptions = groupOptions.filter((opt) => !opt.isDisabled && !opt.isDivider);
    const hasSelectableOptions = selectableOptions.length > 0;
    const selected = Array.isArray(selectedValues)
        ? selectedValues.filter((opt) => !!opt)
        : [];
    const selectedGroupValues = selectableOptions.filter((option) => selected.some((selectedOption) => selectedOption.value === option.value));
    const isChecked = selectableOptions.length > 0 &&
        selectedGroupValues.length === selectableOptions.length;
    const isIndeterminate = selectedGroupValues.length > 0 &&
        selectedGroupValues.length < selectableOptions.length;
    const handleGroupSelect = (e) => {
        e.stopPropagation();
        if (!isMulti || !onChange || !hasSelectableOptions)
            return;
        const groupValues = new Set(selectableOptions.map((opt) => opt.value));
        const selectedValues = new Set(selected.map((item) => item.value));
        let newSelected;
        if (isChecked) {
            // Keep disabled items and any items not part of this group
            newSelected = selected.filter((item) => item.isDisabled || !groupValues.has(item.value));
        }
        else {
            // Add any unselected, selectable options from this group
            const unselectedInGroup = selectableOptions.filter((opt) => !selectedValues.has(opt.value) && !opt.isDisabled);
            newSelected = [...selected, ...unselectedInGroup];
        }
        const hasSelection = newSelected.length > 0;
        onChange(hasSelection ? newSelected : null, {
            action: hasSelection ? "select-option" : "clear",
            option: undefined,
        });
    };
    const isThisGroupHovered = (lastHoveredElement === null || lastHoveredElement === void 0 ? void 0 : lastHoveredElement.type) === "group-header" &&
        (lastHoveredElement === null || lastHoveredElement === void 0 ? void 0 : lastHoveredElement.id) === label;
    const groupHeadingClasses = cx("flex items-start justify-between rounded-md gap-2", headingPaddingMap[size], {
        "cursor-pointer": isMulti && hasSelectableOptions,
        "bg-surface-primary-hover": isMulti && isThisGroupHovered && hasSelectableOptions,
        "flex-row-reverse": !prefixIsOccupiedByIcon,
    });
    const groupHeadingTextClasses = cx("flex flex-col", {
        truncate: !hasMultilineOptions,
    });
    const labelClasses = cx("w-full text-primary", headingLabelFontSizeMap[size], {
        truncate: !hasMultilineOptions,
    });
    const subtitleClasses = cx("text-secondary", subtextFontSizeMap[size], {
        truncate: !hasMultilineOptions,
    });
    const groupHeaderTestId = (_b = groupData === null || groupData === void 0 ? void 0 : groupData.customTestId) !== null && _b !== void 0 ? _b : getTestId({
        testId: selectProps.testId,
        appendText: `group-header-${groupData === null || groupData === void 0 ? void 0 : groupData.value}`,
    });
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { role: "none", className: groupHeadingClasses, onClick: handleGroupSelect, "data-test-id": selectProps.isMulti ? groupHeaderTestId : undefined, onMouseEnter: () => {
                if (setLastHoveredElement) {
                    setLastHoveredElement({ type: "group-header", id: label });
                }
            } },
            React.createElement("div", { className: "min-w-0 flex-1" },
                React.createElement("div", { className: groupHeadingTextClasses },
                    React.createElement(Tooltip, { visible: showLabelTooltip, placement: tooltipPlacement, tooltip: label, overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0" },
                        React.createElement("span", { ref: labelRef, className: labelClasses }, label)),
                    subtitle && (React.createElement(Tooltip, { visible: showSubTitleTooltip, placement: tooltipPlacement, tooltip: subtitle, overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0" },
                        React.createElement("span", { ref: subtitleRef, className: subtitleClasses }, subtitle))))),
            isMulti && selectableOptions.length > 0 && (React.createElement(MenuCheckbox, { isChecked: isChecked, isIndeterminate: isIndeterminate }))),
        React.createElement("div", null, children)));
}
// do not render anything in the indicator component
// which render on the right side of select input
function LoadingIndicator(props) {
    return React.createElement(React.Fragment, null);
}
function Placeholder(props) {
    const placeholderContainerClasses = cx("flex items-center w-full mr-6");
    const { size, placeholder, isDisabled } = props.selectProps;
    const placeholderSizeMap = {
        small: "text-body-s",
        medium: "text-body",
        large: "text-body-l",
    };
    const placeholderTextClasses = cx("text-placeholder truncate", placeholderSizeMap[size], { "text-disabled": isDisabled });
    return (React.createElement(components.Placeholder, Object.assign({}, props),
        React.createElement("div", { className: placeholderContainerClasses },
            React.createElement("span", { className: placeholderTextClasses }, placeholder))));
}
function DropdownIndicator(props) {
    const { isDisabled, menuIsOpen, size } = props.selectProps;
    const caretDownSizeMap = {
        large: "x-small",
        medium: "xx-small",
        small: "xxx-small",
    };
    return (React.createElement(components.DropdownIndicator, Object.assign({}, props),
        React.createElement(React.Fragment, null, menuIsOpen ? (React.createElement(CaretUpFilled, { variant: props.isFocused ? "default" : "subtle", size: caretDownSizeMap[size], disabled: isDisabled })) : (React.createElement(CaretDownFilled, { variant: props.isFocused ? "default" : "subtle", disabled: isDisabled, size: caretDownSizeMap[size] })))));
}
function MultiValueRemove(props) {
    const { isDisabled, size } = props.selectProps;
    const innerProps = Object.assign(Object.assign({}, props.innerProps), { onClick: isDisabled ? noop : props.innerProps.onClick });
    const _props = Object.assign(Object.assign({}, props), { innerProps });
    const clearButtonSizeMap = {
        large: "xx-small",
        medium: "xxx-small",
        small: "xxxx-small",
    };
    return (React.createElement(components.MultiValueRemove, Object.assign({}, _props), props.data.isDisabled ? (React.createElement(React.Fragment, null)) : (React.createElement(CloseOutlined, { size: clearButtonSizeMap[size] }))));
}
function MenuList(props) {
    const { infiniteScrollLoader, onScrollEnd } = props.selectProps;
    const scrollContainerParentRef = useRef(null);
    useEffect(() => {
        if (scrollContainerParentRef.current) {
            const scrollContainerParentElement = scrollContainerParentRef.current;
            const scrollContainer = scrollContainerParentElement.children[0];
            if (!scrollContainer)
                return;
            const onScroll = () => {
                const hasReachedBottom = scrollContainer.scrollHeight -
                    scrollContainer.scrollTop -
                    scrollContainer.clientHeight <
                    1;
                if (hasReachedBottom && typeof onScrollEnd === "function") {
                    onScrollEnd();
                }
            };
            scrollContainer.addEventListener("scroll", onScroll);
            return () => {
                scrollContainer.removeEventListener("scroll", onScroll);
            };
        }
    }, [onScrollEnd]);
    return (
    // in order for scrollContainerParentRef to work properly
    // we must ensure that scrollContainerParentRef is direct parent of MenuList
    React.createElement("div", { ref: scrollContainerParentRef },
        React.createElement(components.MenuList, Object.assign({}, props),
            React.createElement("div", null, props.children),
            isValidElement(infiniteScrollLoader) && infiniteScrollLoader)));
}
function Control(props) {
    const { testId } = props.selectProps;
    return (React.createElement("div", { "data-test-id": getTestId({ testId, appendText: "button" }) },
        React.createElement(components.Control, Object.assign({}, props), props.children)));
}
function MultiValue(props) {
    const { getStyles, index, data, removeProps, selectProps } = props;
    const { testId, isTruncated, menuIsOpen, nonTruncatedOptionsCount, setDropdownMenuIsOpen, size, showLabelPrefix, value: selectedOptions, tagType, } = selectProps;
    const { value, isDisabled = false, customTestId, disabledTooltip, __isNew__, } = data;
    // For newly created options, display just the value instead of the formatted label
    const displayValue = __isNew__ ? value : props.children;
    const overflowMultiValueStyle = Object.assign(Object.assign({}, getStyles("multiValue", props)), { color: "var(--tag-foreground-neutral)", flexShrink: 0, backgroundImage: "unset", paddingLeft: "6px", paddingRight: "6px" });
    //gets all the overflowing values
    const overflow = selectedOptions.slice(nonTruncatedOptionsCount);
    //wrapper passed inside tooltip to show tooltips
    const overflowTooltip = (React.createElement(React.Fragment, null, overflow.map((tooltiptext) => (React.createElement("div", null, tooltiptext.label)))));
    // tag should be not be disabled if the select dropdown is disabled
    const isMultiValueComponentDisabled = isDisabled && !props.selectProps.isDisabled;
    /**
     * @returns { object } { visible: boolean, tooltip: string }
     * visible: whether the tooltip should be visible or not
     * tooltip: the text to be shown in the tooltip
     */
    const multiValueComponentTooltip = (() => {
        if (isMultiValueComponentDisabled)
            return { visible: true, tooltip: disabledTooltip };
        return {
            tooltip: "",
        };
    })();
    const multiValueComponent = (React.createElement(components.MultiValue, Object.assign({}, props),
        React.createElement(Tooltip, { tooltip: multiValueComponentTooltip.tooltip, overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0" },
            React.createElement(Tag, { isDisabled: props.isDisabled, dsVersion: "2.0", testId: customTestId !== null && customTestId !== void 0 ? customTestId : getTestId({ testId, appendText: value }), prefix: showLabelPrefix ? data.icon : null, size: size, type: tagType, onClose: !props.data.isDisabled
                    ? (e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        removeProps.onClick();
                    }
                    : undefined, onCloseMouseDown: (e) => {
                    e.stopPropagation();
                    e.preventDefault();
                } }, displayValue))));
    const tagShowingCountOfOverflowingOptions = (React.createElement(Tooltip, { tooltip: overflowTooltip, destroyTooltipOnScroll: false, overlayInnerStyle: {
            maxWidth: "320px",
            maxHeight: "100px",
            overflowY: "auto",
        }, getTooltipContainer: () => document.body, dsVersion: "2.0" },
        React.createElement("div", { className: FontSizeMap[size], style: overflowMultiValueStyle },
            "+ ",
            (selectedOptions === null || selectedOptions === void 0 ? void 0 : selectedOptions.length) - nonTruncatedOptionsCount)));
    const shouldRenderDefaultMultiValue = menuIsOpen || !isTruncated || index < nonTruncatedOptionsCount;
    setDropdownMenuIsOpen(menuIsOpen);
    if (shouldRenderDefaultMultiValue)
        return multiValueComponent;
    if (index === nonTruncatedOptionsCount)
        return tagShowingCountOfOverflowingOptions;
    return null;
}
/**
 * updated the overflow state i.e. "+number" badge
 * @param node ref to the element which contains overflowing elements
 * @param methods object containing the methods to update the state
 * @returns void
 */
const updateOverflowState = (node, methods) => {
    const { setIsTruncated, setNonTruncatedOptionsCount } = methods;
    if (!node)
        return;
    // list of all the children of the multiValueContainer
    const children = node.children[0].children;
    let containerWidth = node.children[0].clientWidth;
    // insce the list contains the cusor node as well we filter it out
    const multiValueChildren = Array.from(children).filter((child) => child.classList.contains("react-select__multi-value"));
    const multiValueChildrenCount = multiValueChildren.length;
    // calculate the number of non-truncated options
    const nonTruncatedOptionsCount = Array.from(multiValueChildren).filter((child, index) => {
        const computedStyles = window.getComputedStyle(child);
        // get the total width of the child including margin and border
        const marginAndBorderWidth = parseInt(computedStyles.marginLeft, 10) +
            parseInt(computedStyles.marginRight, 10) +
            parseInt(computedStyles.borderLeftWidth, 10) +
            parseInt(computedStyles.borderRightWidth, 10);
        const totalWidthOfChild = child.clientWidth + marginAndBorderWidth;
        containerWidth = containerWidth - totalWidthOfChild;
        // 40 here is the maximum width of the +count badge with 99 as the count i.e +99
        if (multiValueChildrenCount - index > 1 && containerWidth < 40) {
            containerWidth = -1;
            return false;
        }
        return containerWidth >= 0;
    }).length;
    const truncatedOptionsCount = multiValueChildren.length - nonTruncatedOptionsCount;
    setNonTruncatedOptionsCount(nonTruncatedOptionsCount);
    setIsTruncated(truncatedOptionsCount > 0);
};
const ValueContainer = (_a) => {
    var _b;
    var { children } = _a, props = __rest(_a, ["children"]);
    const { selectProps, isMulti } = props;
    const { size, isTruncated, setIsTruncated, setTruncatedOptionsCount, setNonTruncatedOptionsCount, multiValueContainerRef, prefix, value, inputValue, } = selectProps;
    const icon = _.isArray(value) ? (_b = value[0]) === null || _b === void 0 ? void 0 : _b.icon : value === null || value === void 0 ? void 0 : value.icon;
    const conditionallyRenderOptionIconOrPrefix = () => {
        if (icon && inputValue.length === 0) {
            return React.cloneElement(icon, {
                size: SelectSizeValueIconMapping[size] || "xx-small",
            });
        }
        else if (!!prefix) {
            const isValueOrInput = (value === null || value === void 0 ? void 0 : value.length) > 0 || inputValue.length > 0;
            return React.cloneElement(prefix, {
                variant: isValueOrInput ? "default" : "subtle",
                size: SelectSizeValueIconMapping[size],
            });
        }
    };
    const prefixIconMarginMap = {
        small: "mr-1",
        medium: "mr-1.5",
        large: "mr-2",
    };
    return (React.createElement("div", { dir: "auto", className: cx("react-select__customValueContainer flex items-center", {
            [valueContainerStyleMap[size]]: !isMulti,
        }), ref: (node) => {
            multiValueContainerRef.current = node;
            !isTruncated &&
                updateOverflowState(node, {
                    setIsTruncated,
                    setTruncatedOptionsCount,
                    setNonTruncatedOptionsCount,
                });
        } },
        !isMulti && (React.createElement("span", { className: cx("flex shrink-0", {
                [prefixIconMarginMap[size]]: (icon && inputValue.length === 0) || prefix,
            }) }, conditionallyRenderOptionIconOrPrefix())),
        React.createElement(components.ValueContainer, Object.assign({}, props), children)));
};
const Input = (props) => {
    const { selectProps: { inputDivRef, onSearchTextChange, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, }, } = props;
    return (React.createElement("div", { ref: inputDivRef },
        React.createElement(components.Input, Object.assign({}, props, { value: props.value, onChange: (e) => {
                if (typeof onSearchTextChange === "function")
                    onSearchTextChange(e.target.value);
                props.onChange(e);
            }, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy }))));
};
const getOptionBackgroundColor = (isDisabled, isFocused, isArchived, isNew) => {
    if (isFocused && !isNew) {
        return "var(--surface-primary-hover)";
    }
    else if (isArchived) {
        return `repeating-linear-gradient(
      45deg,
      transparent,
      transparent 16px,
      #ebebeb 15px,
      #ebebeb 17px
    )`;
    }
    else {
        return "var(--surface-primary-enabled)";
    }
};
const getOptionAriaLabel = (option) => {
    // For creatable options, return plain text for screen readers
    const optionWithIsNew = option;
    if (optionWithIsNew.__isNew__) {
        return `Create "${option.value}"`;
    }
    // For regular options, return the label
    return typeof option.label === "string" ? option.label : String(option.label);
};
export const SelectDropdownV2 = forwardRef((_a, ref) => {
    var { onChange, defaultValue, isMulti, hasMultilineOptions = false, isCreatable = false, onCreateOption, size = "medium", error, isClearable = true, options, testId, isSelectAllEnabled = true, hideDropdownIndicator = false, showWarning = false, value, showOverflowingTagsCount = false, lang, infiniteScrollLoader, loader = null, useDynamicOverlayWidth = false, prefix, tooltipPlacement = "bottomLeft", onScrollEnd = noop, onSearchTextChange, shouldStopPropagation = false, showLabelPrefix = false, tagType = "filled", label, labelSuffix, labelPrefix, subText, titleSuffix, variant = SelectDropdownVariant.OUTLINED, allOptionPrefix, allOptionLabel, onMouseEnter, onMouseLeave, onFocus, "aria-label": ariaLabel = "Select option", "aria-labelledby": ariaLabelledby } = _a, rest = __rest(_a, ["onChange", "defaultValue", "isMulti", "hasMultilineOptions", "isCreatable", "onCreateOption", "size", "error", "isClearable", "options", "testId", "isSelectAllEnabled", "hideDropdownIndicator", "showWarning", "value", "showOverflowingTagsCount", "lang", "infiniteScrollLoader", "loader", "useDynamicOverlayWidth", "prefix", "tooltipPlacement", "onScrollEnd", "onSearchTextChange", "shouldStopPropagation", "showLabelPrefix", "tagType", "label", "labelSuffix", "labelPrefix", "subText", "titleSuffix", "variant", "allOptionPrefix", "allOptionLabel", "onMouseEnter", "onMouseLeave", "onFocus", "aria-label", "aria-labelledby"]);
    const t = useTranslation(lang);
    const [isOpen, setIsOpen] = useState(false);
    const refSelectContainer = React.useRef(null);
    const optionToBeCreatedTextRef = React.useRef(null);
    const [alignRight, setAlignRight] = useState(false);
    const menuRef = useRef(null);
    const combinedRef = composeRefs(ref, menuRef);
    const allOptionsCount = useMemo(() => {
        // Count only non-disabled options
        return options === null || options === void 0 ? void 0 : options.reduce((count, option) => {
            if (option.isDivider || option.isDisabled)
                return count;
            if (option.options && _.isArray(option.options)) {
                // For groups, only count non-disabled options within the group
                return count + option.options.filter((opt) => !opt.isDisabled).length;
            }
            return count + 1;
        }, 0);
    }, [options]);
    const selectedOptionsCount = useMemo(() => {
        if (!value)
            return 0;
        if (!isMulti)
            return value ? 1 : 0;
        if (!_.isArray(value))
            return 0;
        // Filter out invalid selections and disabled items
        return value.filter((selectedOption) => {
            if (!selectedOption)
                return false;
            const option = selectedOption;
            if (option.isDivider)
                return false;
            if (option.__isNew__)
                return false;
            if (isValidElement(selectedOption))
                return false;
            if (option.isDisabled)
                return false; // Exclude disabled items from count
            return true;
        }).length;
    }, [value, isMulti]);
    const menuStyles = {
        menu: (base, state) => {
            const { useDynamicOverlayWidth } = state.selectProps;
            return Object.assign(Object.assign(Object.assign(Object.assign({}, base), (alignRight && { right: 0 })), { boxShadow: "none" }), (useDynamicOverlayWidth && {
                maxWidth: "320px",
                width: "max-content",
            }));
        },
    };
    useLayoutEffect(() => {
        if (!isOpen || !menuRef.current)
            return;
        const menuList = (() => {
            var _a, _b, _c, _d, _e;
            if (!isCreatable)
                return (_b = (_a = menuRef.current) === null || _a === void 0 ? void 0 : _a.select) === null || _b === void 0 ? void 0 : _b.menuListRef;
            return (_e = (_d = (_c = menuRef.current) === null || _c === void 0 ? void 0 : _c.select) === null || _d === void 0 ? void 0 : _d.select) === null || _e === void 0 ? void 0 : _e.menuListRef;
        })();
        setAlignRight((prev) => {
            if (menuList instanceof Element) {
                const { right, left } = menuList.getBoundingClientRect();
                const isOffscreenRightHorizontally = right > window.innerWidth;
                const isOffscreenLeftHorizontally = left < 0;
                if (isOffscreenRightHorizontally)
                    return true;
                else if (isOffscreenLeftHorizontally)
                    return false;
            }
            return prev;
        });
    }, [isOpen]);
    const { staticOption } = rest;
    const { noOptionsText = t("no_option"), placeholder = t("search"), createText = t("create"), noOptionsDescription = "", noOptionsVariant = "default", } = rest;
    const SelectComponent = isCreatable
        ? CreatableSelect
        : Select;
    const findIfIconIsPresentInOptions = (options) => {
        if (!options)
            return false;
        return options.some((option) => {
            const optionIsDivider = option.isDivider;
            if (optionIsDivider)
                return false;
            const optionsInsideGroup = option.options;
            if (!optionsInsideGroup)
                return option.icon;
            return optionsInsideGroup.some((childOption) => childOption.icon);
        });
    };
    const isIconPresentInAnyOptions = useMemo(() => {
        return findIfIconIsPresentInOptions(options);
    }, [options]);
    const multiValueContainerRef = useRef(null);
    const inputDivRef = useRef(null);
    const [dropdownMenuIsOpen, setDropdownMenuIsOpen] = useState(false);
    const [isTruncated, setIsTruncated] = useState(false);
    const [nonTruncatedOptionsCount, setNonTruncatedOptionsCount] = useState(0);
    const [previousAction, setPreviousAction] = useState();
    const [lastHoveredElement, setLastHoveredElement] = useState(null);
    const _onChange = (value, action) => {
        var _a;
        const { action: actionType } = action;
        // had to use this util function because we need to keep track if there is any value selected
        // to alternatively render dropdownIndicator or clearIndicator
        if ((_a = action.removedValue) === null || _a === void 0 ? void 0 : _a.isDisabled)
            return;
        if (onChange) {
            onChange(value, action);
        }
        setPreviousAction(actionType);
        updateOverflowState(multiValueContainerRef.current, {
            setIsTruncated,
            setNonTruncatedOptionsCount,
        });
        setIsTruncated(false);
    };
    // Sorting the selected value
    const groupingDisabledValues = () => {
        return isMulti
            ? _.isArray(value)
                ? _.sortBy(value, "isDisabled")
                : [value]
            : value;
    };
    const updateOption = (option, optionsArray, parentOption, hasNextDivider) => {
        const optionWithMeta = Object.assign(Object.assign(Object.assign({}, option), (parentOption && { groupId: parentOption.value })), (hasNextDivider && { hasNextDivider: true }));
        optionsArray.push(optionWithMeta);
    };
    const updatedOptions = useCallback(() => {
        const parentOptionsArray = [];
        options === null || options === void 0 ? void 0 : options.forEach((option, index) => {
            // Skip divider options entirely - they won't be rendered by react-select
            if (option.isDivider)
                return;
            const nextOption = options[index + 1];
            const hasNextDivider = nextOption === null || nextOption === void 0 ? void 0 : nextOption.isDivider;
            if (option.options) {
                // Handle grouped options
                const childrenOptionsArray = [];
                option.options.forEach((sub_option, subIndex) => {
                    var _a;
                    // Skip divider options in groups
                    if (sub_option.isDivider)
                        return;
                    const nextSubOption = (_a = option.options) === null || _a === void 0 ? void 0 : _a[subIndex + 1];
                    const hasNextSubDivider = nextSubOption === null || nextSubOption === void 0 ? void 0 : nextSubOption.isDivider;
                    updateOption(sub_option, childrenOptionsArray, option, hasNextSubDivider);
                });
                if (childrenOptionsArray.length) {
                    parentOptionsArray.push(Object.assign(Object.assign({}, option), { options: childrenOptionsArray }));
                }
            }
            else {
                // Handle non-grouped options
                updateOption(option, parentOptionsArray, undefined, hasNextDivider);
            }
        });
        if (staticOption) {
            return [...parentOptionsArray, staticOption];
        }
        return parentOptionsArray;
    }, [options, staticOption]);
    const selectAllOption = useMemo(() => {
        const baseOption = {
            label: allOptionLabel !== null && allOptionLabel !== void 0 ? allOptionLabel : t("select_all"),
            value: "select-all",
        };
        if (allOptionsCount === 0)
            return null;
        // Early return if no icons are present
        if (!isIconPresentInAnyOptions && !allOptionPrefix) {
            return baseOption;
        }
        const checkNextItemPrefixSize = () => {
            for (const option of options) {
                const { isDivider, options: childOptions, iconSize, subtitle, icon, } = option;
                if (isDivider || !icon)
                    continue;
                if (!childOptions || childOptions.length === 0) {
                    if (iconSize)
                        return iconSize;
                    if (subtitle)
                        return "large";
                    return "small";
                }
                for (const childOption of childOptions) {
                    const { isDivider: childIsDivider, iconSize: childIconSize, subtitle: childSubtitle, icon: childIcon, } = childOption;
                    if (childIsDivider || !childIcon)
                        continue;
                    if (childIconSize)
                        return childIconSize;
                    if (childSubtitle)
                        return "large";
                    return "small";
                }
            }
            return "small";
        };
        const computedIconSize = checkNextItemPrefixSize();
        const baseIconElement = allOptionPrefix || (React.createElement(Avatar, { dsVersion: "2.0", iconType: "group", color: "violet", theme: "light" }));
        const selectAllPrefixElement = (() => {
            if (!isValidElement(baseIconElement))
                return undefined;
            return baseIconElement;
        })();
        // Early return if icon validation fails
        if (!selectAllPrefixElement) {
            return baseOption;
        }
        const isSelectAllPrefixElementAvatar = selectAllPrefixElement.type.displayName === "Avatar";
        const getSelectAllPrefixElementSize = () => {
            if (isSelectAllPrefixElementAvatar) {
                return SelectAllOptionIconSizeMap[computedIconSize];
            }
            return optionIconSizeMap[size];
        };
        const processedIconElement = React.cloneElement(selectAllPrefixElement, {
            size: getSelectAllPrefixElementSize(),
            className: cx({
                "icon-secondary": !isSelectAllPrefixElementAvatar,
            }),
        });
        return Object.assign(Object.assign({}, baseOption), { iconSize: computedIconSize, icon: processedIconElement });
    }, [
        t,
        isIconPresentInAnyOptions,
        options,
        allOptionPrefix,
        allOptionLabel,
        size,
    ]);
    const getOptionsIncludingSelectAll = useCallback(() => {
        const updated = updatedOptions();
        if (selectAllOption) {
            return [selectAllOption, ...updated];
        }
        return updated;
    }, [updatedOptions, selectAllOption]);
    const [currentOptions, setCurrentOptions] = useState(() => {
        const updated = updatedOptions();
        // Early return: Don't add select all option if not multi-select
        if (!isMulti)
            return updated;
        // Early return: Don't add select all option if select all is disabled
        if (!isSelectAllEnabled)
            return updated;
        // Early return: Don't add select all option if no actual options exist
        if (updated.length === 0)
            return updated;
        // If staticOption is provided, its added to the updated array so donot add selectAll
        if (staticOption && updated.length === 1)
            return updated;
        // if select all opton is null return updated options
        if (!selectAllOption)
            return updated;
        return [selectAllOption, ...updated];
    });
    useLayoutEffect(() => {
        var _a;
        // when removing a value from the select dropdown, the dropdown should not scroll to the end
        if (previousAction === "remove-value" ||
            !inputDivRef ||
            !inputDivRef.current ||
            !dropdownMenuIsOpen)
            return;
        // scroll to the end of input div containing tags only if the dropdown is open
        const children = (_a = multiValueContainerRef.current) === null || _a === void 0 ? void 0 : _a.children;
        const lastChild = children === null || children === void 0 ? void 0 : children[children.length - 1];
        if (lastChild)
            lastChild.scrollLeft = lastChild.scrollWidth;
    }, [isTruncated, dropdownMenuIsOpen]);
    useEffect(() => {
        updateOverflowState(multiValueContainerRef.current, {
            setIsTruncated,
            setNonTruncatedOptionsCount,
        });
    }, [showOverflowingTagsCount]);
    useEffect(() => {
        setCurrentOptions(() => {
            const updated = updatedOptions();
            // Early return: Don't add select all option if not multi-select
            if (!isMulti)
                return updated;
            // Early return: Don't add select all option if select all is disabled
            if (!isSelectAllEnabled)
                return updated;
            // Early return: Don't add select all option if no actual options exist
            if (updated.length === 0)
                return updated;
            // If staticOption is provided, its added to the updated array so donot add selectAll
            if (staticOption && updated.length === 1)
                return updated;
            // if select all opton is null return updated options
            if (!selectAllOption)
                return updated;
            return [selectAllOption, ...updated];
        });
    }, [updatedOptions, isMulti, isSelectAllEnabled]);
    const onChangeHandler = (selected, action) => {
        var _a, _b;
        // code to handle select all option
        const updatedSelected = updatedOptions()
            .filter((group) => group.options) // filter out non-group options
            .map((group) => group.options) // get the options within each group
            .flat(); // flatten the array of options
        // also handle the case for non-grouped options
        const nonGroupedOptions = updatedOptions().filter((group) => !group.options);
        updatedSelected.push(...nonGroupedOptions);
        // Filter the option with isDivider=true as it is not a valid option
        const filteredSelected = updatedSelected.filter((option) => !(option === null || option === void 0 ? void 0 : option.isDivider) && !isValidElement(option));
        // if the selected value is a valid element in case of single selection select-dropdown, return it
        if (isValidElement(selected)) {
            return;
        }
        // if select all option is selected, then select all options
        if (_.isArray(selected) && selected.length > 0) {
            const lastSelectedValue = (_a = selected[selected.length - 1]) === null || _a === void 0 ? void 0 : _a.value;
            const isSelectAllOption = lastSelectedValue === "select-all";
            // if select all option is selected, toggle between selecting all or deselecting all
            if (isSelectAllOption) {
                // Note: Keep select all option visible - do not filter it out
                // Check if all options are already selected (excluding select-all and disabled options)
                const currentSelectedValues = _.isArray(value) ? value : [];
                const selectableOptions = filteredSelected.filter((option) => !(option === null || option === void 0 ? void 0 : option.isDisabled));
                // Edge case: If no selectable options exist, don't proceed with select all
                if (selectableOptions.length === 0) {
                    return;
                }
                // Create a Set of selectable option values for efficient lookups
                const selectableOptionValuesSet = new Set(selectableOptions.map((option) => option.value));
                const selectedEnabledOptions = currentSelectedValues.filter((selectedOption) => selectableOptionValuesSet.has(selectedOption === null || selectedOption === void 0 ? void 0 : selectedOption.value) &&
                    !selectedOption.isDisabled);
                const allOptionsSelected = selectableOptions.length > 0 &&
                    selectedEnabledOptions.length === selectableOptions.length;
                const newlyCreatedOptions = currentSelectedValues.filter((option) => { var _a; return (_a = option) === null || _a === void 0 ? void 0 : _a.__isNew__; });
                if (allOptionsSelected) {
                    // If all options are selected, deselect all (keep only disabled and newly created options)
                    const disabledOptions = currentSelectedValues.filter((option) => option.isDisabled);
                    // Preserve newly created options when deselecting all
                    return _onChange([
                        ...disabledOptions,
                        ...newlyCreatedOptions,
                    ], action);
                }
                else {
                    // If not all options are selected, select all options (excluding disabled ones)
                    const enabledOptions = filteredSelected.filter((option) => !(option === null || option === void 0 ? void 0 : option.isDisabled));
                    const disabledOptions = currentSelectedValues.filter((option) => option === null || option === void 0 ? void 0 : option.isDisabled);
                    return _onChange([
                        ...enabledOptions,
                        ...disabledOptions,
                        ...newlyCreatedOptions,
                    ].filter((option) => (option === null || option === void 0 ? void 0 : option.value) !== "select-all" &&
                        !(option === null || option === void 0 ? void 0 : option.isDivider) &&
                        !isValidElement(option)), action);
                }
            }
        }
        // if removed option is disabled, then do not remove it
        if (action.removedValue && action.removedValue.isDisabled) {
            return;
        }
        // handling the clearAll icon indicator functionality for removing all selected options at once except the disabled ones
        if (action.action === "clear") {
            setCurrentOptions(getOptionsIncludingSelectAll());
            return _onChange(isMulti
                ? (_b = action.removedValues) === null || _b === void 0 ? void 0 : _b.filter((option) => option === null || option === void 0 ? void 0 : option.isDisabled)
                : null, action);
        }
        // return the default onChange function
        if (action.action === "select-option" && isValidElement(action.option)) {
            //this triggers onclick twice : once via webapp onClick and again via DS
            const { onClick } = action.option.props;
            onClick && onClick();
            return;
        }
        return _onChange(selected, action);
    };
    const formatCreateLabel = useCallback((inputValue) => {
        return (React.createElement("span", { className: "flex items-center" },
            React.createElement(AddCircleOutlined, { variant: "link", className: "min-w-[20px]" }),
            React.createElement("span", { className: `text-semantic-info ml-2 ${!hasMultilineOptions && "truncate"}`, style: Object.assign({}, (hasMultilineOptions && {
                    wordBreak: "break-word",
                })), ref: optionToBeCreatedTextRef },
                createText,
                " ",
                `"${inputValue}"`)));
    }, [createText, hasMultilineOptions]);
    const noOptionsMessage = useCallback(() => {
        if (noOptionsVariant === "inline") {
            return (React.createElement("div", { className: cx("flex flex-col px-4 py-2 text-secondary") },
                React.createElement("div", { className: "text-body" }, noOptionsText),
                React.createElement("div", { className: "text-body-s" }, noOptionsDescription)));
        }
        return (React.createElement("div", { className: noResultWrapperClasses },
            React.createElement(SearchOutlined, { variant: "subtle" }),
            React.createElement("div", { className: cx("flex flex-col max-w-[320px]") },
                React.createElement("div", { className: NoResultTextSizeMap[size] }, noOptionsText),
                React.createElement("div", { className: NoResultDescriptionSizeMap[size] }, noOptionsDescription))));
    }, [noOptionsText, noOptionsDescription, size, noOptionsVariant]);
    const selectFieldContainerClasses = cx("w-full group/selectInput flex", {
        "flex-col gap-2": variant === SelectDropdownVariant.OUTLINED,
        "gap-6 items-center": variant === SelectDropdownVariant.PLAIN,
    });
    const labelContainerClasses = cx("w-full", {
        "max-w-50": variant === SelectDropdownVariant.PLAIN,
    });
    return (React.createElement("div", { "data-ds-version": "2.0", className: selectFieldContainerClasses, ref: refSelectContainer, onKeyDown: (e) => {
            if (e.key === "Escape") {
                e.stopPropagation();
            }
        }, onMouseEnter: onMouseEnter, onMouseLeave: onMouseLeave, onFocus: onFocus, 
        // Should stop propagation is added only for the click event
        // the keyboard events should be taken later when full keyboard
        // a11y is implemented
        onClick: (e) => {
            if (shouldStopPropagation) {
                e.stopPropagation();
            }
        } },
        label && (React.createElement("div", { className: labelContainerClasses },
            React.createElement(Label, { label: label, subText: subText, size: size, suffix: labelSuffix, prefix: labelPrefix, titleSuffix: titleSuffix }))),
        React.createElement(SelectComponent, Object.assign({ menuPlacement: "auto", closeMenuOnScroll: (e) => {
                return isOpen && e.target.contains(refSelectContainer.current);
            }, hideSelectedOptions: false, onMenuOpen: () => {
                setIsOpen(true);
                // Clear hover state when menu opens to prevent stale hover styles
                setLastHoveredElement(null);
            }, onMenuClose: () => {
                setIsOpen(false);
                // Clear hover state when menu closes
                setLastHoveredElement(null);
            }, menuPortalTarget: document.body, menuPosition: "fixed", maxMenuHeight: 324, 
            // menuShouldBlockScroll={true} // blocks scroll events on parent to prevent dropdown from moving along with scroll on screen
            ref: combinedRef }, rest, { "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, value: groupingDisabledValues(), options: isMulti && isSelectAllEnabled ? currentOptions : updatedOptions(), variant: variant, classNamePrefix: showOverflowingTagsCount ? "react-select" : "", noOptionsMessage: noOptionsMessage, onChange: onChangeHandler, onScrollEnd: onScrollEnd, onSearchTextChange: onSearchTextChange, size: size, placeholder: placeholder, isClearable: isClearable, isMulti: isMulti, closeMenuOnSelect: !isMulti, onCreateOption: onCreateOption, formatCreateLabel: formatCreateLabel, styles: Object.assign(Object.assign({}, customStyles), menuStyles), error: error, showWarning: showWarning, hideDropdownIndicator: hideDropdownIndicator, testId: getTestId({ testId, appendText: "select-item" }), showOverflowingTagsCount: showOverflowingTagsCount, inputDivRef: inputDivRef, isTruncated: isTruncated, setIsTruncated: setIsTruncated, setDropdownMenuIsOpen: setDropdownMenuIsOpen, nonTruncatedOptionsCount: nonTruncatedOptionsCount, setNonTruncatedOptionsCount: setNonTruncatedOptionsCount, multiValueContainerRef: multiValueContainerRef, iconPresentInOptions: isIconPresentInAnyOptions, isLoading: !!loader, infiniteScrollLoader: infiniteScrollLoader, loader: loader, useDynamicOverlayWidth: useDynamicOverlayWidth, hasMultilineOptions: hasMultilineOptions, optionToBeCreatedTextRef: optionToBeCreatedTextRef, showLabelPrefix: showLabelPrefix, tagType: tagType, allOptionsCount: allOptionsCount, selectedOptionsCount: selectedOptionsCount, lastHoveredElement: lastHoveredElement, setLastHoveredElement: setLastHoveredElement, getOptionLabel: getOptionAriaLabel, components: {
                Option,
                ClearIndicator,
                Placeholder,
                DropdownIndicator,
                MultiValueRemove,
                SingleValue,
                MenuList,
                Control,
                MultiValue,
                ValueContainer,
                Input,
                LoadingIndicator,
                LoadingMessage,
                Group,
            }, filterOption: (option, inputValue) => {
                if (typeof onSearchTextChange === "function")
                    return true;
                if (typeof option.label !== "string") {
                    // to handle isCreatable case
                    return true;
                }
                return (localSearch({
                    text: option.data.isDivider
                        ? ""
                        : `${option.label.toString().toLocaleLowerCase()} ${option.data.subtitle
                            ? option.data.subtitle.toString().toLocaleLowerCase()
                            : ""}`,
                    searchText: inputValue.toLocaleLowerCase(),
                }) >= 0);
            }, tabSelectsValue: false, prefix: prefix, tooltipPlacement: tooltipPlacement }))));
});
SelectDropdownV2.displayName = "SelectDropdown";
//# sourceMappingURL=SelectDropdown.js.map
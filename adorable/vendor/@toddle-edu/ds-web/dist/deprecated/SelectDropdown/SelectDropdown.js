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
import { CloseOutlined, CloseCircleFilled, TickLargeOutlined, CaretDownFilled, CaretUpFilled, AddCircleOutlined, } from "@toddle-edu/ds-icons";
import { colors, elevations } from "@toddle-edu/ds-theme";
import composeRefs from "@seznam/compose-react-refs";
import { Tooltip } from "../Tooltip";
import { ConditionalWrapper, noop, getTestId, checkStringIsHTMLElement, splitLegacyProps, } from "../../Utils/commonHelpers";
import { localSearch } from "../../Utils/localSearch";
import { IconButton } from "../Button";
import _ from "lodash";
import { useDSContext, useTranslation } from "../../Utils/DSContext";
import { SelectDropdownV2, } from "../../components/SelectDropdown";
import useTooltipVisibilityObserver from "../../hooks/useTooltipVisibilityObserver";
import { MenuCheckbox } from "../../components/Menu/MenuCheckbox";
const SelectControlSizeStyleMapping = {
    small: {
        minHeight: 32,
        borderRadius: 4,
    },
    medium: {
        minHeight: 40,
        borderRadius: 6,
    },
    large: {
        minHeight: 48,
        borderRadius: 8,
    },
    "x-large": {
        minHeight: 56,
        borderRadius: 10,
    },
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
const customStyles = {
    option: (base, state) => (Object.assign(Object.assign({}, base), { display: "flex", padding: "12px 16px", width: state.data.value === "select-all" ? "max-content" : "", backgroundColor: state.data.value === "select-all"
            ? ""
            : state.data.isArchived
                ? state.isDisabled
                    ? colors.surfaceDisabled
                    : getOptionBackgroundColor(state.isFocused, state.data.isArchived, state.data.__isNew__)
                : getOptionBackgroundColor(state.isFocused, state.data.isArchived, state.data.__isNew__), backgroundImage: state.data.isArchived ? archivedOptionBackground : "", borderTop: state.data.isArchived ? `1px solid ${colors.borderSubtle}` : ``, borderBottom: state.data.isArchived
            ? `1px solid ${colors.borderSubtle}`
            : ``, cursor: state.isDisabled ? "not-allowed" : "pointer", color: state.data.value === "select-all"
            ? colors.textSuccess
            : state.isDisabled
                ? colors.textDisabled
                : colors.textSubtle, ":active": state.data.value === "select-all"
            ? {
                backgroundColor: "",
            }
            : "", ":hover": state.data.value === "select-all"
            ? ""
            : state.data.isArchived
                ? {
                    backgroundImage: !state.isDisabled ? archivedOptionBackground : "",
                    color: state.isDisabled ? colors.textDisabled : colors.textDefault,
                    backgroundColor: state.isDisabled ? "" : colors.surfaceHover,
                }
                : {
                    backgroundColor: state.isDisabled ? "" : colors.surfaceHover,
                    color: state.isDisabled ? colors.textDisabled : colors.textDefault,
                } })),
    menuList: (base, state) => {
        const { staticOption } = state.selectProps;
        return Object.assign(Object.assign(Object.assign({}, base), elevations["elevation-2B"]), { borderRadius: "8px", padding: staticOption ? "8px 0px 0px" : "8px 0", border: `1px solid ${colors.borderSubtle}` });
    },
    menuPortal: (base, state) => (Object.assign(Object.assign({}, base), { zIndex: 1150, minWidth: "92px" })),
    multiValue: (base, state) => {
        const { showOverflowingTagsCount } = state.selectProps;
        return Object.assign(Object.assign(Object.assign({}, base), { display: "flex", height: "24px", alignItems: "center", backgroundImage: state.data.isArchived ? archivedTagBackground : "", backgroundColor: state.selectProps.isDisabled || state.data.isDisabled
                ? colors.surfaceDisabled
                : colors.white, border: state.selectProps.isDisabled || state.data.isDisabled
                ? `1px solid ${colors.borderSubtle}`
                : `1px solid ${colors.borderDefault}`, borderRadius: "4px", ":hover": {
                // apply hover style only if the select dropdown is not disabled
                border: !(state.selectProps.isDisabled || state.data.isDisabled)
                    ? `1px solid ${colors.borderHover}`
                    : "",
            } }), (showOverflowingTagsCount && {
            maxWidth: "96px",
            minWidth: "unset",
        }));
    },
    multiValueLabel: (base, state) => (Object.assign(Object.assign({}, base), { color: state.selectProps.isDisabled
            ? colors.textDisabled
            : colors.textDefault })),
    multiValueRemove: (base, state) => (Object.assign(Object.assign({}, base), { padding: "0 3px 0 0", 
        // cursor: state.isDisabled ? "not-allowed" : "pointer",
        ":hover": {
            background: "inherit",
        } })),
    container: (base, state) => (Object.assign(Object.assign({}, base), { width: "100%", pointerEvents: "inherit" })),
    control: (base, state) => {
        let borderColor;
        if (state.isDisabled) {
            borderColor = colors.borderSubtle;
        }
        else if (state.selectProps.error) {
            borderColor = colors.borderCritical;
        }
        else if (state.selectProps.showWarning) {
            borderColor = colors.borderWarning;
        }
        else if (state.isFocused) {
            borderColor = colors.borderActive;
        }
        else {
            borderColor = colors.borderSubtle;
        }
        return Object.assign(Object.assign(Object.assign({}, base), SelectControlSizeStyleMapping[state.selectProps.size]), { fontWeight: 500, maxHeight: "200px", overflow: "auto", cursor: state.selectProps.isDisabled ? "not-allowed" : "default", borderColor, boxShadow: "none", backgroundColor: state.selectProps.isDisabled
                ? colors.surfaceDisabled
                : colors.white, ":hover": {
                borderColor: state.isDisabled
                    ? colors.borderSubtle
                    : state.selectProps.error
                        ? colors.borderCritical
                        : state.selectProps.showWarning
                            ? colors.borderWarning
                            : state.isFocused
                                ? colors.borderActive
                                : colors.borderHover,
            } });
    },
    valueContainer: (base, state) => {
        const { showOverflowingTagsCount } = state.selectProps;
        return Object.assign(Object.assign(Object.assign({}, base), { margin: (() => {
                switch (state.selectProps.size) {
                    case "small":
                        return "0px";
                    case "medium":
                        return "0 12px 0 0";
                    case "large":
                    case "x-large":
                        return "7px 16px 7px 0px";
                }
            })(), padding: 0 }), (showOverflowingTagsCount && {
            flexWrap: "nowrap",
            overflow: "auto",
        }));
    },
    placeholder: (base, state) => (Object.assign(Object.assign({}, base), { width: "100%", display: "flex" })),
    indicatorSeparator: (base, state) => (Object.assign(Object.assign({}, base), { display: "none" })),
    dropdownIndicator: (base, state) => {
        let display;
        if ((state.hasValue && state.selectProps.isClearable) ||
            (state.hasValue && state.selectProps.isDisabled)) {
            display = "none";
        }
        else {
            display = "flex";
        }
        return Object.assign(Object.assign({}, base), { display, alignItems: "center", padding: 0, cursor: "pointer", marginRight: state.selectProps.size === "small" ? "4px" : "16px" });
    },
    indicatorsContainer: (base, state) => (Object.assign(Object.assign({}, base), { display: state.selectProps.hideDropdownIndicator ? "none" : "flex", height: `calc(${SelectControlSizeStyleMapping[state.selectProps.size].minHeight}px - 2px)`, position: "sticky", top: "0px" })),
    clearIndicator: (base, state) => (Object.assign(Object.assign({}, base), { padding: 0, marginRight: "16px", cursor: "pointer", display: state.hasValue ? "flex" : "none" })),
    group: (base, state) => ({
    // to override the default group style
    }),
    groupHeading: (base, state) => ({
        color: colors.textDefault,
        padding: "12px 16px",
        fontWeight: "600",
        fontSize: "16px",
        lineHeight: "24px",
    }),
};
const SelectSizeValueIconMapping = {
    small: "xxx-small",
    medium: "xx-small",
    large: "xx-small",
    "x-large": "x-small",
};
const valueContainerStyleMap = {
    small: "ml-2",
    medium: "ml-3",
    large: "ml-4",
    "x-large": "ml-4",
};
function SingleValue(_a) {
    var { children } = _a, props = __rest(_a, ["children"]);
    const { size, tooltipPlacement } = props.selectProps;
    const { icon, value, customTestId } = props.data;
    const labelRef = useRef(null);
    const showTooltip = useTooltipVisibilityObserver({
        elementRef: labelRef,
        dependencies: [children],
    });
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
                        className: "text-white text-tooltip",
                    }) }, children)) },
                React.createElement("span", { ref: labelRef, dir: "auto", className: cx("truncate", size === "small" ? "text-body-2" : "text-body-1", {
                        "text-textDefault": (props.hasValue && props.isDisabled) || !props.isDisabled,
                        "text-textDisabled": !props.hasValue && props.isDisabled,
                    }) }, children)))));
}
function Option(props) {
    const { options } = props;
    const { loader, staticOption, optionToBeCreatedTextRef } = props.selectProps;
    const hasNoOptions = staticOption && (options === null || options === void 0 ? void 0 : options.length) === 1;
    const renderLoader = () => {
        if (!!loader && hasNoOptions)
            return React.createElement("div", { className: "flex justify-center align-items" }, loader);
    };
    // if current element is static option i.e. react-element
    // return the element as a sticky footer
    if (isValidElement(props.data)) {
        const component = props.data;
        return (React.createElement(React.Fragment, null,
            renderLoader(),
            React.createElement("div", { className: "sticky bottom-0 py-1 bg-surfaceWhite border-t-1 border-borderSubtle text-body-1" },
                React.createElement(components.Option, Object.assign({}, props), cloneElement(component, {
                    className: `w-full flex items-center`,
                })))));
    }
    const { subtitle, label, icon, value, isDivider, isDisabled = false, disabledTooltip, __isNew__, customTestId, hasNextDivider, } = props.data;
    let { hasMultilineOptions, showCheckbox, iconPresentInOptions: prefixIsOccupiedByIcon, tooltipPlacement, } = props.selectProps;
    const { isSelected, isMulti, selectProps } = props;
    const { inputValue } = selectProps;
    if (checkStringIsHTMLElement(subtitle)) {
        hasMultilineOptions = true;
    }
    const optionClasses = cx("p-4 flex items-center justify-between", {
        "border-b-1 border-borderSubtle": hasNextDivider && !inputValue,
    });
    const labelContainerClasses = cx("flex flex-col", !hasMultilineOptions && "truncate");
    const labelClasses = cx(value === "select-all" ? "text-label-3" : "text-body-1", !hasMultilineOptions && "truncate", "text-left");
    const subtitleClasses = cx("text-body-3 text-textSubtle pt-1 text-left", !hasMultilineOptions && "truncate");
    const labelRef = useRef(null);
    const subtitleRef = useRef(null);
    const showSubtitleTooltip = useTooltipVisibilityObserver({
        elementRef: subtitleRef,
        dependencies: [subtitle],
    });
    const showLabelTooltip = useTooltipVisibilityObserver({
        elementRef: labelRef,
        dependencies: [label],
    });
    const showOptionToBeCreatedTooltip = useTooltipVisibilityObserver({
        elementRef: optionToBeCreatedTextRef,
        dependencies: [__isNew__],
    });
    const isNewOption = !!__isNew__;
    const showTooltip = showLabelTooltip || (isNewOption && showOptionToBeCreatedTooltip);
    const maxWidth = (() => {
        if (value === "select-all")
            return "";
        if (isNewOption)
            return "100%";
        return "calc(100% - 28px)";
    })();
    const shouldRenderCheckbox = isMulti && !isNewOption && showCheckbox && value !== "select-all";
    const getLabelSuffix = () => {
        const shouldRenderCheckboxAsSuffix = shouldRenderCheckbox && prefixIsOccupiedByIcon;
        const shouldRenderTickAsSuffix = !shouldRenderCheckbox;
        const tickIndicatorContainerClasses = cx("flex ml-2", {
            "h-[20px] w-[20px]": !isNewOption,
        });
        if (shouldRenderCheckboxAsSuffix) {
            return (React.createElement(MenuCheckbox, { style: {
                    marginLeft: "8px",
                }, isChecked: isSelected, disabled: isDisabled }));
        }
        if (shouldRenderTickAsSuffix) {
            return (React.createElement("span", { className: tickIndicatorContainerClasses }, isSelected && React.createElement(TickLargeOutlined, null)));
        }
        return "";
    };
    const getLabelPrefix = () => {
        if (prefixIsOccupiedByIcon)
            return icon;
        if (shouldRenderCheckbox)
            return React.createElement(MenuCheckbox, { isChecked: isSelected, disabled: isDisabled });
        return null;
    };
    const getLabelPrefixWrappedInSpan = () => {
        const labelPrefix = getLabelPrefix();
        return labelPrefix && React.createElement("span", { className: "flex mr-2" }, labelPrefix);
    };
    // If it's a divider, don't render an option, just return null
    if (isDivider) {
        return null;
    }
    return (React.createElement(Tooltip, { visible: props.isDisabled, placement: tooltipPlacement, tooltip: disabledTooltip, overlayInnerStyle: { maxWidth: "320px" } },
        React.createElement("div", { "data-test-id": customTestId !== null && customTestId !== void 0 ? customTestId : `${props.selectProps.testId}-${value}` },
            React.createElement(components.Option, Object.assign({}, props, { className: optionClasses }),
                React.createElement("div", { style: { maxWidth: maxWidth }, className: "flex items-center" },
                    getLabelPrefixWrappedInSpan(),
                    React.createElement("div", { className: labelContainerClasses },
                        React.createElement(Tooltip, { visible: showTooltip, placement: tooltipPlacement, tooltip: label, overlayInnerStyle: { maxWidth: "320px" } },
                            React.createElement("span", { dir: "auto", ref: labelRef, className: labelClasses }, label)),
                        subtitle && (React.createElement(Tooltip, { visible: showSubtitleTooltip, placement: tooltipPlacement, tooltip: subtitle, overlayInnerStyle: { maxWidth: "320px" } },
                            React.createElement("div", { dir: "auto", ref: subtitleRef, className: subtitleClasses, dangerouslySetInnerHTML: {
                                    __html: subtitle,
                                } }))))),
                getLabelSuffix()))));
}
function ClearIndicator(props) {
    const { testId } = props.selectProps;
    return (React.createElement(components.ClearIndicator, Object.assign({}, props),
        React.createElement(CloseCircleFilled, { variant: "subtle", size: "xx-small", "data-test-id": getTestId({ testId, appendText: "clear-button" }) })));
}
function LoadingMessage(props) {
    const { loader } = props.selectProps;
    return (React.createElement("div", { className: "flex justify-center items-center", "data-test-id": "loading-message" }, loader));
}
// do not render anything in the indicator component
// which render on the right side of select input
function LoadingIndicator(props) {
    return React.createElement(React.Fragment, null);
}
function Placeholder(props) {
    const placeholderContainerClasses = cx("flex items-center w-full mr-6");
    const { size, placeholder, isDisabled } = props.selectProps;
    const placeholderTextClasses = cx("text-textPlaceholder truncate", size === "small" ? "text-body-2" : "text-body-1", {
        "text-textDisabled": isDisabled,
    });
    return (React.createElement(components.Placeholder, Object.assign({}, props),
        React.createElement("div", { className: placeholderContainerClasses },
            React.createElement("span", { className: placeholderTextClasses }, placeholder))));
}
function DropdownIndicator(props) {
    const { isDisabled, menuIsOpen } = props.selectProps;
    return (React.createElement(components.DropdownIndicator, Object.assign({}, props), menuIsOpen ? (React.createElement(CaretUpFilled, { variant: "subtle", size: "xx-small" })) : (React.createElement(CaretDownFilled, { variant: "subtle", disabled: isDisabled, size: "xx-small" }))));
}
function MultiValueRemove(props) {
    const { isDisabled, testId } = props.selectProps;
    const { customTestId, value } = props.data;
    const innerProps = Object.assign(Object.assign({}, props.innerProps), { onClick: isDisabled ? noop : props.innerProps.onClick });
    const _props = Object.assign(Object.assign({}, props), { innerProps });
    const tagCloseButtonTestId = (() => {
        if (customTestId) {
            return getTestId({
                testId: customTestId,
                appendText: "tag-close",
            });
        }
        return getTestId({ testId, appendText: `${value}-tag-close` });
    })();
    return (React.createElement(components.MultiValueRemove, Object.assign({}, _props), props.data.isDisabled ? (React.createElement(React.Fragment, null)) : (React.createElement(IconButton, { icon: React.createElement(CloseOutlined, null), disabled: isDisabled, variant: "plain", size: "xxx-small", testId: tagCloseButtonTestId }))));
}
function MenuList(props) {
    return (React.createElement("div", null,
        React.createElement(components.MenuList, Object.assign({}, props),
            React.createElement("div", null, props.children))));
}
function Control(props) {
    const { testId } = props.selectProps;
    return (React.createElement("div", { "data-test-id": getTestId({ testId, appendText: "button" }) },
        React.createElement(components.Control, Object.assign({}, props), props.children)));
}
function MultiValue(props) {
    const { getStyles, index, data, selectProps } = props;
    const { testId, isTruncated, menuIsOpen, nonTruncatedOptionsCount, setDropdownMenuIsOpen, value: selectedOptions, } = selectProps;
    const { value, isDisabled = false, customTestId, disabledTooltip } = data;
    const overflowMultiValueStyle = Object.assign(Object.assign({}, getStyles("multiValue", props)), { flexShrink: 0, backgroundImage: "unset", paddingLeft: "6px", paddingRight: "6px" });
    //gets all the overflowing values
    const overflow = selectedOptions.slice(nonTruncatedOptionsCount);
    //wrapper passed inside tooltip to show tooltips
    const overflowTooltip = (React.createElement(React.Fragment, null, overflow.map((tooltiptext) => (React.createElement("div", null, tooltiptext.label)))));
    const [isMultiValueComponentLabelOverflowing, setIsMultiValueComponentLabelOverflowing,] = useState(false);
    const checkIfLabelIsOverflowing = (node) => {
        if (!node)
            return;
        setIsMultiValueComponentLabelOverflowing(node.scrollWidth > node.offsetWidth);
    };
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
        if (isMultiValueComponentLabelOverflowing)
            return { visible: true, tooltip: props.children };
        return {
            visible: false,
            tooltip: "",
        };
    })();
    const tagLabelTestId = (() => {
        if (customTestId) {
            return getTestId({ testId: customTestId, appendText: "tag" });
        }
        return getTestId({ testId, appendText: `${value}-tag` });
    })();
    const multiValueComponent = (React.createElement(components.MultiValue, Object.assign({}, props),
        React.createElement(Tooltip, { tooltip: multiValueComponentTooltip.tooltip, visible: multiValueComponentTooltip.visible, overlayInnerStyle: { maxWidth: "320px" } },
            React.createElement("div", { className: "truncate", "data-test-id": tagLabelTestId, ref: checkIfLabelIsOverflowing }, props.children))));
    const tagShowingCountOfOverflowingOptions = (React.createElement(Tooltip, { tooltip: overflowTooltip, destroyTooltipOnScroll: false, overlayInnerStyle: {
            maxWidth: "320px",
            maxHeight: "100px",
            overflowY: "auto",
        }, getTooltipContainer: () => document.body },
        React.createElement("div", { style: overflowMultiValueStyle },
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
            const isValueOrInput = value || inputValue.length > 0;
            return React.cloneElement(prefix, {
                variant: isValueOrInput ? "default" : "subtle",
                size: SelectSizeValueIconMapping[size],
            });
        }
    };
    return (React.createElement("div", { dir: "auto", className: cx("react-select__customValueContainer flex items-center", valueContainerStyleMap[size]), ref: (node) => {
            multiValueContainerRef.current = node;
            !isTruncated &&
                updateOverflowState(node, {
                    setIsTruncated,
                    setTruncatedOptionsCount,
                    setNonTruncatedOptionsCount,
                });
        } },
        !isMulti && (React.createElement("span", { className: cx("flex shrink-0", {
                "mr-2": (icon && inputValue.length === 0) || prefix,
            }) }, conditionallyRenderOptionIconOrPrefix())),
        React.createElement(components.ValueContainer, Object.assign({}, props), children)));
};
const Input = (props) => {
    const { selectProps: { inputDivRef, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, }, } = props;
    return (React.createElement("div", { ref: inputDivRef },
        React.createElement(components.Input, Object.assign({}, props, { "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy }))));
};
const getOptionBackgroundColor = (isFocused, isArchived, isNew) => {
    // returns the correct background color for the option
    if (isFocused && !isNew) {
        return colors.surfaceHover;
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
        return colors.white;
    }
};
const getOptionAriaLabel = (option) => {
    // For creatable options, return plain text for screen readers
    const optionWithIsNew = option;
    if (optionWithIsNew.__isNew__) {
        return option.value;
    }
    // For regular options, return the label
    return typeof option.label === "string" ? option.label : String(option.label);
};
const SelectDropdown = forwardRef((_a, ref) => {
    var { onChange, defaultValue, isMulti, hasMultilineOptions = false, isCreatable = false, onCreateOption, size = "medium", error, isClearable = true, options, testId, isSelectAllEnabled = true, hideDropdownIndicator = false, showWarning = false, value, showOverflowingTagsCount = false, showCheckbox, lang, loader = null, useDynamicOverlayWidth = false, prefix, tooltipPlacement = "bottomLeft", "aria-label": ariaLabel = "Select option", "aria-labelledby": ariaLabelledby } = _a, rest = __rest(_a, ["onChange", "defaultValue", "isMulti", "hasMultilineOptions", "isCreatable", "onCreateOption", "size", "error", "isClearable", "options", "testId", "isSelectAllEnabled", "hideDropdownIndicator", "showWarning", "value", "showOverflowingTagsCount", "showCheckbox", "lang", "loader", "useDynamicOverlayWidth", "prefix", "tooltipPlacement", "aria-label", "aria-labelledby"]);
    const t = useTranslation(lang);
    const [isOpen, setIsOpen] = useState(false);
    const refSelectContainer = React.useRef(null);
    const optionToBeCreatedTextRef = React.useRef(null);
    const { staticOption } = rest;
    const { noOptionsText = t("no_option"), placeholder = t("search"), createText = t("create"), } = rest;
    const [alignRight, setAlignRight] = useState(false);
    const menuRef = useRef(null);
    const combinedRef = composeRefs(ref, menuRef);
    const menuStyles = {
        menu: (base, state) => {
            const { useDynamicOverlayWidth } = state.selectProps;
            return Object.assign(Object.assign(Object.assign(Object.assign({}, base), { boxShadow: "none" }), (alignRight && { right: 0 })), (useDynamicOverlayWidth && {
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
    const selectAllOption = {
        label: t("select_all"),
        value: "select-all",
    };
    const [currentOptions, setCurrentOptions] = useState((_.isArray(value) && value.length <= updatedOptions().length - 1) || // -1 because of select all option,
        ((value === null || value === undefined) && updatedOptions().length > 0)
        ? [selectAllOption, ...updatedOptions()]
        : updatedOptions());
    let isOnChangeCalled = false;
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
        if (((_.isArray(value) &&
            value.length <=
                (staticOption
                    ? updatedOptions().length - 2
                    : updatedOptions().length - 1)) ||
            ((value === null || value === undefined) &&
                updatedOptions().length > 0)) &&
            !isOnChangeCalled) {
            setCurrentOptions([selectAllOption, ...updatedOptions()]);
        }
        else {
            setCurrentOptions(updatedOptions());
        }
    }, [updatedOptions]);
    const onChangeHandler = (selected, action) => {
        var _a, _b;
        isOnChangeCalled = true;
        function containsAllOptions(array1, array2) {
            // Convert the array2 to a Set for efficient membership checks
            const checkSet = new Set(array2);
            // Iterate through each object in the array1
            for (let i = 0; i < array1.length; i++) {
                const currentObject = array1[i];
                // If the current object is not found in the checkSet, return false
                if (!checkSet.has(currentObject)) {
                    return false;
                }
            }
            // All objects in the mainArray are present in the array2
            return true;
        }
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
        if (Array.isArray(selected) && selected.length > 0) {
            const lastSelectedValue = (_a = selected[selected.length - 1]) === null || _a === void 0 ? void 0 : _a.value;
            const isSelectAllOption = lastSelectedValue === "select-all";
            if (!updatedOptions().find((option) => option.value === "select-all")) {
                setCurrentOptions([selectAllOption, ...updatedOptions()]);
            }
            // if select all option is selected, then remove it from the list of options in overlay
            if (isSelectAllOption) {
                setCurrentOptions((prev) => prev.filter((option) => option.value !== "select-all" && !option.isDivider));
                function getUnionOptions(array1, array2) {
                    const combinedArray = array1.concat(array2);
                    const uniqueOptions = Array.from(new Set(combinedArray.map((option) => option.value)));
                    const unionOptions = uniqueOptions.map((value) => combinedArray.find((option) => option.value === value));
                    return unionOptions;
                }
                return _onChange(getUnionOptions(filteredSelected, selected).filter((option) => (option === null || option === void 0 ? void 0 : option.value) !== "select-all" &&
                    !(option === null || option === void 0 ? void 0 : option.isDivider) &&
                    !isValidElement(option)), action);
            }
        }
        // if removed option is disabled, then do not remove it
        if (action.removedValue && action.removedValue.isDisabled) {
            return;
        }
        // if all options are selected, then remove the select all option from the list of options in overlay
        if (isMulti &&
            containsAllOptions(filteredSelected, _.isArray(selected) ? selected : [selected])) {
            setCurrentOptions((prev) => prev.filter((option) => option.value !== "select-all" && !option.isDivider));
        }
        // handling the clearAll icon indicator functionality for removing all selected options at once except the disabled ones
        if (action.action === "clear") {
            setCurrentOptions([selectAllOption, ...updatedOptions()]);
            return _onChange(isMulti
                ? (_b = action.removedValues) === null || _b === void 0 ? void 0 : _b.filter((option) => option.isDisabled)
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
            React.createElement("span", { className: `text-textLink ml-2 ${!hasMultilineOptions && "truncate"}`, style: Object.assign({}, (hasMultilineOptions && {
                    wordBreak: "break-word",
                })), ref: optionToBeCreatedTextRef },
                createText,
                " ",
                `"${inputValue}"`)));
    }, [createText, hasMultilineOptions]);
    const noOptionsMessage = useCallback(() => {
        return noOptionsText;
    }, [noOptionsText]);
    const selectFieldContainerClasses = cx("w-full");
    return (React.createElement("div", { "data-ds-version": "1.0", className: selectFieldContainerClasses, ref: refSelectContainer, onKeyDown: (e) => {
            if (e.key === "Escape") {
                e.stopPropagation();
            }
        } },
        React.createElement(SelectComponent, Object.assign({ menuPlacement: "auto", closeMenuOnScroll: (e) => {
                return isOpen && e.target.contains(refSelectContainer.current);
            }, hideSelectedOptions: isMulti && !showCheckbox, onMenuOpen: () => setIsOpen(true), onMenuClose: () => setIsOpen(false), menuPortalTarget: document.body, menuPosition: "fixed", maxMenuHeight: 324, 
            // menuShouldBlockScroll={true} // blocks scroll events on parent to prevent dropdown from moving along with scroll on screen
            ref: combinedRef }, rest, { value: groupingDisabledValues(), options: isMulti && isSelectAllEnabled ? currentOptions : updatedOptions(), classNamePrefix: showOverflowingTagsCount ? "react-select" : "", noOptionsMessage: noOptionsMessage, onChange: onChangeHandler, size: size, placeholder: placeholder, isClearable: isMulti ? true : isClearable, isMulti: isMulti, closeMenuOnSelect: !isMulti, onCreateOption: onCreateOption, formatCreateLabel: formatCreateLabel, styles: Object.assign(Object.assign({}, customStyles), menuStyles), error: error, showWarning: showWarning, hideDropdownIndicator: hideDropdownIndicator, testId: getTestId({ testId, appendText: "select-item" }), showOverflowingTagsCount: showOverflowingTagsCount, inputDivRef: inputDivRef, isTruncated: isTruncated, setIsTruncated: setIsTruncated, setDropdownMenuIsOpen: setDropdownMenuIsOpen, nonTruncatedOptionsCount: nonTruncatedOptionsCount, setNonTruncatedOptionsCount: setNonTruncatedOptionsCount, multiValueContainerRef: multiValueContainerRef, showCheckbox: showCheckbox, iconPresentInOptions: isIconPresentInAnyOptions, isLoading: !!loader, loader: loader, useDynamicOverlayWidth: useDynamicOverlayWidth, hasMultilineOptions: hasMultilineOptions, optionToBeCreatedTextRef: optionToBeCreatedTextRef, components: {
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
                // Group,
            }, filterOption: (option, inputValue) => {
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
            }, tabSelectsValue: false, prefix: prefix, tooltipPlacement: tooltipPlacement, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, getOptionLabel: getOptionAriaLabel }))));
});
const SelectDropdownSelector = forwardRef((props, ref) => {
    var _a;
    const { dsVersion: contextDsVersion } = useDSContext();
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return React.createElement(SelectDropdownV2, Object.assign({}, propsWithoutLegacy, { ref: ref }));
    }
    return React.createElement(SelectDropdown, Object.assign({}, propsWithoutLegacy, legacyProps, { ref: ref }));
});
export { SelectDropdownSelector as SelectDropdown };
SelectDropdown.displayName = "SelectDropdown";
SelectDropdownSelector.displayName = "SelectDropdown";
//# sourceMappingURL=SelectDropdown.js.map
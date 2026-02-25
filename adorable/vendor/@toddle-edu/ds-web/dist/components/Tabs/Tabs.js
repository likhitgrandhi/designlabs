import React, { useRef, useEffect, useState, useLayoutEffect, isValidElement, useMemo, } from "react";
import cx from "classnames";
import { getTestId, noop } from "../../Utils/commonHelpers";
import { Tooltip } from "../../deprecated/Tooltip";
import _ from "lodash";
import { DotsHorizontalOutlined } from "@toddle-edu/ds-icons";
import { Dropdown, DropdownMenu } from "../../deprecated/Dropdown";
import { IconButton } from "../../deprecated/Button";
import useTooltipVisibilityObserver from "../../hooks/useTooltipVisibilityObserver";
const Tab = (props) => {
    var _a;
    const { tab, type = "flexible", onChange, name, value, variant = "inline", testId, containerStyle = {}, tabWidth, size = "large", "aria-controls": ariaControls, } = props;
    const { disabled, disabledTooltip } = tab;
    const labelRef = useRef(null);
    const showLabelTooltip = useTooltipVisibilityObserver({
        elementRef: labelRef,
        dependencies: [tabWidth, type],
    });
    const isTabActive = tab.value === value;
    // tab container-variant classes
    const tabContainerVariantClasses = cx(
    // common classes
    "border-r-1 border-r-[var(--border-secondary)] p-3 border-b-4 text-body", {
        [isTabActive
            ? "text-primary border-b-[var(--border-active)]"
            : "text-secondary border-b-[var(--border-secondary)] hover:border-b-[var(--border-hover)]"]: !tab.disabled,
        "text-disabled border-b-[var(--border-disabled)]": tab.disabled,
    });
    const getInlineTabBorderColor = () => {
        if (isTabActive && tab.disabled)
            return "border-disabled";
        else if (isTabActive)
            return "border-active";
    };
    const tabInlineVariantClasses = cx(
    //common classes
    "px-2 border-transparent border-b-4", size === "large" ? "p-1.5 text-body-l" : "p-1 text-body", {
        [isTabActive
            ? "text-primary"
            : "text-secondary hover:text-primary hover:border-b-[var(--border-hover)]"]: !tab.disabled,
    }, getInlineTabBorderColor());
    const tabContainerClasses = cx(
    // default classes
    "group/tabs flex justify-center items-center h-full relative", tab.customComponent ? "flex-col" : "", {
        "flex-1": type === "fixed",
    }, variant === "container"
        ? tabContainerVariantClasses
        : tabInlineVariantClasses, tab.disabled ? "cursor-not-allowed text-disabled" : "cursor-pointer");
    const inputClasses = cx("opacity-0 absolute top-0 left-0 w-0 h-0", tab.disabled ? "cursor-not-allowed" : "cursor-pointer");
    const labelClasses = cx("truncate max-w-full", {
        "group-hover/tabs:text-primary": !tab.disabled,
    });
    const tooltipClasses = cx("max-h-full -mx-2.5 px-2.5 overflow-y-auto");
    const componentContainerClasses = cx("flex justify-center items-center pb-1");
    const prefixIconClasses = cx("flex flex-shrink-0", {
        "icon-active": isTabActive,
        "icon-secondary": !isTabActive,
        "group-hover/tabs:icon-hover": !tab.disabled,
    });
    const tooltip = (React.createElement("div", { className: tooltipClasses, style: { maxWidth: 280 } }, tab.label));
    const renderPrefix = () => {
        if (!isValidElement(tab.prefix))
            return;
        const prefixIcon = tab.prefix;
        return prefixIcon.type.displayName === "Avatar"
            ? React.cloneElement(prefixIcon, {
                className: `${prefixIcon.props.className} flex flex-shrink-0`,
            })
            : React.cloneElement(prefixIcon, {
                size: "xx-small",
                className: prefixIconClasses,
            });
    };
    const tabId = useMemo(() => _.uniqueId(`${tab.value}-`), [tab.value]);
    const shouldShowDisabledTooltip = Boolean(disabled && disabledTooltip);
    const shouldShowLabelTooltip = !shouldShowDisabledTooltip && showLabelTooltip;
    return (React.createElement(Tooltip, { dsVersion: "2.0", tooltip: disabledTooltip, visible: shouldShowDisabledTooltip, align: { offset: [0, -8] }, overlayInnerStyle: { maxWidth: "320px" } },
        React.createElement("label", { className: tabContainerClasses, style: {
                width: tabWidth,
            }, htmlFor: tabId, "data-test-id": (_a = tab.customTestId) !== null && _a !== void 0 ? _a : getTestId({
                testId,
                appendText: `tab-${tab.value}`,
            }), "data-checked": value === tab.value ? "true" : "false", role: "none" },
            tab.customComponent && (React.createElement("div", { className: componentContainerClasses }, tab.customComponent)),
            React.createElement("input", { id: tabId, name: name, className: inputClasses, type: "radio", role: "tab", "aria-labelledby": tab.value, "aria-selected": isTabActive, "aria-controls": ariaControls, disabled: tab.disabled, checked: value ? tab.value === value : false, onChange: (event) => {
                    if (!tab.disabled) {
                        onChange(tab.value, event);
                    }
                } }),
            React.createElement("div", { className: "flex justify-center items-center w-full gap-2", style: Object.assign({}, containerStyle) },
                renderPrefix(),
                React.createElement(Tooltip, { dsVersion: "2.0", tooltip: tooltip, visible: shouldShowLabelTooltip },
                    React.createElement("span", { id: tab.value, "aria-hidden": true, className: labelClasses, ref: labelRef, dir: "auto" }, tab.label)),
                tab.suffix &&
                    React.cloneElement(tab.suffix, {
                        className: `${tab.suffix.props.className} flex flex-shrink-0`,
                    })))));
};
export const TabsV2 = (props) => {
    const { options = [], value, onChange = noop, name = "tabs", type = "flexible", hasSeparator = false, variant = "inline", testId, containerStyle = {}, wrapperRef = null, size = "medium", theme = "light", "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, } = props;
    const tabsContainerRef = useRef(null);
    const [tabWidth, setTabWidth] = useState("auto");
    // List of tabOptions that can be adjusted on the screen
    const [allowedTabs, setAllowedTabs] = useState(options);
    const tabXEndpointsRef = useRef(null);
    const prevOptions = useRef(options);
    const prevType = useRef(type);
    useEffect(() => {
        const isOptionChanged = !_.isEqual(prevOptions.current, options);
        if (type === "fixed" &&
            tabsContainerRef &&
            tabsContainerRef.current &&
            options.length) {
            setTabWidth((tabsContainerRef.current.getBoundingClientRect().width /
                options.length).toFixed(2) + "px");
        }
        else {
            setTabWidth("auto");
        }
        if (isOptionChanged || prevType.current !== type) {
            prevOptions.current = options;
            setAllowedTabs(options);
        }
        prevType.current = type;
    }, [type, options]);
    useLayoutEffect(() => {
        var _a;
        if (variant === "inline" && type === "flexible") {
            const tabsElm = (_a = tabsContainerRef.current) === null || _a === void 0 ? void 0 : _a.querySelectorAll("label"); // tabs are <label>
            let firstX = 0;
            const clientRectsEndPoint = _.map(tabsElm, (label, idx) => {
                const rect = label.getBoundingClientRect();
                const { x, width } = rect;
                if (idx === 0) {
                    firstX = x;
                }
                return x + width - firstX;
            });
            tabXEndpointsRef.current = clientRectsEndPoint;
        }
        else {
            setAllowedTabs(options);
        }
    }, [tabWidth, variant, type]);
    // Function to update the allowed tabs in view
    const updateAllowedTabs = () => {
        var _a;
        if (wrapperRef && wrapperRef.current) {
            let wrapperWidth = (_a = wrapperRef.current) === null || _a === void 0 ? void 0 : _a.clientWidth;
            const { paddingLeft, paddingRight } = getComputedStyle(wrapperRef.current);
            const paddingX = parseFloat(paddingLeft) + parseFloat(paddingRight);
            wrapperWidth -= paddingX;
            // If we can't adjust all the options in the wrapper,
            // reduce wrapperWidth by 50 to accomodate iconButton(width around 48)
            // and then try accomodating options inside wrapper.
            if (tabXEndpointsRef.current &&
                wrapperWidth <
                    tabXEndpointsRef.current[tabXEndpointsRef.current.length - 1]) {
                wrapperWidth -= 50;
            }
            let displayTabsCount = _.size(_.filter(tabXEndpointsRef.current, (xEndPoint) => {
                return xEndPoint <= wrapperWidth;
            }));
            // If selected option is overflowing, then try to adjust it
            // at the end of Tabs by replacing it with the ending ones.
            let selectedOption;
            options.forEach((option, idx) => {
                if (option.value === value && idx > 0 && idx >= displayTabsCount) {
                    let tabWidth = tabXEndpointsRef.current[idx] - tabXEndpointsRef.current[idx - 1];
                    selectedOption = option;
                    for (let i = displayTabsCount - 1; i >= 0; i--) {
                        tabWidth -=
                            tabXEndpointsRef.current[i] -
                                (i - 1 > 0 ? tabXEndpointsRef.current[i - 1] : 0);
                        displayTabsCount--;
                        if (tabWidth <= 0)
                            break;
                    }
                }
            });
            const displayTabs = _.slice(options, 0, displayTabsCount);
            if (selectedOption) {
                displayTabs.push(selectedOption);
            }
            setAllowedTabs(displayTabs);
        }
    };
    // update the allowed tabs on every window resize
    useEffect(() => {
        if (wrapperRef && variant === "inline" && type === "flexible") {
            window.addEventListener("resize", updateAllowedTabs);
            updateAllowedTabs();
        }
        return () => window.removeEventListener("resize", updateAllowedTabs);
    }, [wrapperRef === null || wrapperRef === void 0 ? void 0 : wrapperRef.current, variant, type, tabWidth, value]);
    const getNonDisplayableTabs = () => {
        const values = allowedTabs.map((tab) => tab.value);
        const filtered = options.filter((option) => !values.includes(option.value));
        return _.map(filtered, (each) => ({
            label: each.label,
            key: each.value,
            disabled: each.disabled,
            disabledTooltip: each.disabledTooltip,
            icon: each.prefix,
            customTestId: each.customTestId,
        }));
    };
    const tabsContainerClasses = cx("h-full items-center", { dark: theme === "dark" }, type === "flexible" ? "inline-flex justify-center" : "flex", variant === "container"
        ? "border-l-1 border-t-1 border-secondary"
        : hasSeparator
            ? "border-secondary border-b-1 rounded-0.5"
            : "", "tabs-container");
    return (React.createElement("div", { ref: tabsContainerRef, className: tabsContainerClasses, "data-ds-version": "2.0", "data-test-id": getTestId({
            testId,
            appendText: `tabs-container`,
        }), role: "tablist", "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby },
        allowedTabs.map((tab, idx) => {
            return (React.createElement(Tab, { key: tab.value, tab: tab, onChange: onChange, value: value, type: type, name: name, variant: variant, testId: testId, containerStyle: containerStyle, tabWidth: tabWidth, size: size, "aria-controls": tab["aria-controls"] }));
        }),
        _.size(allowedTabs) !== _.size(options) ? (React.createElement(Dropdown, { overlay: React.createElement(DropdownMenu, { dsVersion: "2.0", options: getNonDisplayableTabs(), value: value, showSelection: true, onClick: (e) => {
                    onChange(e.key);
                }, testId: getTestId({
                    testId,
                    appendText: "more-options",
                }) }) },
            React.createElement(IconButton, { dsVersion: "2.0", icon: React.createElement(DotsHorizontalOutlined, null), size: "small", type: "plain", variant: "neutral", role: "tab", "aria-selected": "false", "aria-label": "More options", "aria-haspopup": "true", testId: getTestId({
                    testId,
                    appendText: "more-options",
                }) }))) : null));
};
//# sourceMappingURL=Tabs.js.map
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
import React, { useRef, useEffect, useState, useLayoutEffect, useMemo, } from "react";
import cx from "classnames";
import { getTestId, noop } from "../../Utils/commonHelpers";
import { Tooltip } from "../Tooltip";
import _ from "lodash";
import { DotsHorizontalOutlined } from "@toddle-edu/ds-icons";
import { Dropdown } from "../Dropdown";
import { IconButton } from "../Button";
import { DropdownMenu } from "../Dropdown";
import { TabsV2 } from "../../components/Tabs";
import { useDSContext } from "../../Utils/DSContext";
const Tab = (props) => {
    var _a;
    const { tab, type = "flexible", onChange, name, value, theme = "light", variant = "inline", testId, containerStyle = {}, tabWidth, showCountOnBadge = false, badgeVariant, showZeroOnBadge, } = props;
    const labelRef = useRef(null);
    const [showTooltip, setShowTooltip] = useState(false);
    useEffect(() => {
        if (type === "fixed" && labelRef && labelRef.current) {
            const dataElement = labelRef === null || labelRef === void 0 ? void 0 : labelRef.current;
            if (dataElement.scrollWidth > (dataElement === null || dataElement === void 0 ? void 0 : dataElement.offsetWidth)) {
                setShowTooltip(true);
            }
        }
        else
            setShowTooltip(false);
    }, [tabWidth]);
    const isTabActive = tab.value === value;
    /**
     * checks the state of tab and returns a prefix for the tab classes
     * @returns a prefix for the tab classes based on whether the tab is active or not
     */
    const tabState = () => {
        return !isTabActive ? "non-" : "";
    };
    // tab container-variant classes
    const tabContainerVariantClasses = cx(
    // common classes
    `text-body-2 border-r-1 border-borderSubtle ${tabState()}active-tab-container`, !tab.disabled && "hover:text-textDefault", 
    // active/inactive classes
    /**
     * If the tab is disabled then we shall not add any text related classes
     * apart from text-textDisabled
     */
    !tab.disabled ? (isTabActive ? "text-textDefault" : "text-textSubtle") : "");
    const themeAndActiveStateBasedClasses = () => {
        if (theme === "dark") {
            /**
             * If the tab is disabled then apply not class else apply the class based on
             * whether the tab is active or not
             */
            return isTabActive
                ? "text-textOn"
                : tab.disabled
                    ? ""
                    : "text-textOnSubtle hover:text-textOnDefault";
        }
        else {
            /**
             * If the tab is disabled then apply not class else apply the class based on
             * whether the tab is active or not
             */
            return isTabActive
                ? "text-textDefault"
                : tab.disabled
                    ? ""
                    : "text-textSubtle hover:text-textDefault";
        }
    };
    const tabInlineVariantClasses = cx(
    //common classes
    "text-body-1", 
    // only theme based classes
    theme === "dark"
        ? `${tabState()}active-tab-dark-inline`
        : `${tabState()}active-tab-light-inline`, 
    // theme and tab state based classes
    themeAndActiveStateBasedClasses());
    const tabContainerClasses = cx(
    // default classes
    "h-full min-h-12 px-3 flex justify-center items-center relative cursor-pointer", tab.customComponent ? "flex-col" : "", {
        "flex-1": type === "fixed",
    }, variant === "container"
        ? tabContainerVariantClasses
        : tabInlineVariantClasses, tab.disabled && "cursor-not-allowed text-textDisabled disabled-tab");
    const inputClasses = cx("opacity-0 absolute top-0 left-0 w-0 h-0", tab.disabled ? "cursor-not-allowed" : "cursor-pointer");
    const labelClasses = cx("truncate max-w-full");
    const tooltipClasses = cx("max-h-full -mx-2.5 px-2.5 overflow-y-auto");
    const componentContainerClasses = cx("flex justify-center items-center pb-1");
    const tooltip = (React.createElement("div", { className: tooltipClasses, style: { maxWidth: 280 } }, tab.label));
    const tabId = useMemo(() => _.uniqueId(`${tab.value}-`), [tab.value]);
    const tabLabelId = useMemo(() => _.uniqueId(`tab-label-`), []);
    return (React.createElement("label", { className: tabContainerClasses, style: {
            width: tabWidth,
        }, htmlFor: tabId, "data-test-id": (_a = tab.customTestId) !== null && _a !== void 0 ? _a : getTestId({
            testId,
            appendText: `tab-${tab.value}`,
        }), role: "none", "data-checked": value === tab.value ? "true" : "false" },
        tab.customComponent && (React.createElement("div", { className: componentContainerClasses }, tab.customComponent)),
        React.createElement("input", { id: tabId, name: name, className: inputClasses, type: "radio", role: "tab", disabled: tab.disabled, "aria-labelledby": tabLabelId, "aria-selected": isTabActive, checked: value ? tab.value === value : false, onChange: () => {
                if (!tab.disabled) {
                    onChange(tab.value);
                }
            } }),
        React.createElement("div", { className: "flex justify-center items-center w-full", style: Object.assign({}, containerStyle) },
            React.createElement(Tooltip, { tooltip: tooltip, visible: showTooltip },
                React.createElement("span", { id: tabLabelId, "aria-hidden": true, className: labelClasses, ref: labelRef, dir: "auto" }, tab.label)),
            tab.suffix && (React.createElement("span", { className: "px-2" }, React.cloneElement(tab.suffix, {
                className: `${tab.suffix.props.className} flex`,
            }))))));
};
const Tabs = (props) => {
    const { options = [], value, onChange = noop, name = "tabs", type = "flexible", theme = "light", hasSeparator = false, variant = "inline", testId, containerStyle = {}, wrapperRef = null, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, } = props;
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
            setAllowedTabs(options);
        }
        else {
            setTabWidth("auto");
        }
        if (isOptionChanged || prevType.current != type) {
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
            customTestId: each.customTestId,
        }));
    };
    // ! Redundant method becuase we can easily check the condition inside the loop
    // serching for count prop in options
    // useEffect(() => {
    //   options.filter((option) => "count" in option).length > 0 &&
    //     setShowCount(true);
    // }, [options]);
    const tabsContainerClasses = cx("h-full items-center", type === "flexible" ? "inline-flex justify-center" : "flex", variant === "container"
        ? "border-l-1 border-t-1 border-borderSubtle"
        : hasSeparator && theme === "light"
            ? "border-borderSubtle border-b-1 rounded-0.5"
            : hasSeparator && theme === "dark"
                ? "border-borderOnSubtle border-b-1 rounded-0.5"
                : "", {
        "bg-surfaceDark": theme === "dark" && variant === "inline",
    }, "tabs-container");
    return (React.createElement("div", { ref: tabsContainerRef, className: tabsContainerClasses, "data-ds-version": "1.0", "data-test-id": getTestId({
            testId,
            appendText: `tabs-container`,
        }), role: "tablist", "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby },
        allowedTabs.map((tab, idx) => {
            return (React.createElement(Tab, { key: tab.value, tab: tab, onChange: onChange, value: value, type: type, name: name, theme: theme, variant: variant, testId: testId, containerStyle: containerStyle, tabWidth: tabWidth }));
        }),
        _.size(allowedTabs) !== _.size(options) ? (React.createElement(Dropdown, { overlay: React.createElement(DropdownMenu, { options: getNonDisplayableTabs(), value: value, showSelection: true, onClick: (e) => {
                    onChange(e.key);
                }, testId: getTestId({
                    testId,
                    appendText: "more-options",
                }) }) },
            React.createElement(IconButton, { size: "large", variant: theme === "light" ? "plain" : "dark", icon: React.createElement(DotsHorizontalOutlined, null), "aria-label": "More options", "aria-selected": "false", "aria-haspopup": "true", role: "tab", testId: getTestId({
                    testId,
                    appendText: "more-options",
                }) }))) : null));
};
const TabSelector = (props) => {
    var _a;
    const { dsVersion: contextDsVersion } = useDSContext();
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    if (finalDsVersion === "2.0") {
        return React.createElement(TabsV2, Object.assign({}, rest));
    }
    return React.createElement(Tabs, Object.assign({}, rest));
};
TabSelector.displayName = "Tabs";
export { TabSelector as Tabs };
//# sourceMappingURL=Tabs.js.map
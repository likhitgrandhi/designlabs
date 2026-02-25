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
import React, { useState, useEffect, useRef, forwardRef } from "react";
import cx from "classnames";
import _ from "lodash";
import { ChevronLeftOutlined, ChevronRightOutlined, } from "@toddle-edu/ds-icons";
import gsap from "gsap";
import SliderSubmenuContext from "./context/SideNavigationSliderSubmenuContext";
import { TierThreeOption } from "./TierThreeContainer";
import { TierTwoOption } from "./TierTwoContainer";
import { TierOneOption, renderSliderSubmenuHeader } from "./TierOneContainer";
import { IconButton } from "../Button";
import { SideNavigationV2, } from "../../components/SideNavigation";
import { useDSContext } from "../../Utils/DSContext";
import { noop, getTestId, splitLegacyProps } from "../../Utils/commonHelpers";
import { Divider, getParentOptionKey, } from "../../components/SideNavigation/commonHelpers";
// helper component to render options
const SideNavigationOption = ({ options, rootNodeKey, selectedOptionKey, theme, _onClick, rootKey, showSuffixOnHover, testId, onCheckboxClick, checkboxesState, showCheckboxesForAll, }) => {
    var _a, _b;
    if (options[rootNodeKey] && options[rootNodeKey].children) {
        return (_b = (_a = options[rootNodeKey]) === null || _a === void 0 ? void 0 : _a.children) === null || _b === void 0 ? void 0 : _b.map((rootChildKey) => {
            switch (options[rootChildKey].tier) {
                case 3:
                    return (React.createElement(TierThreeOption, { key: rootChildKey, option: options[rootChildKey], theme: theme, selectedOptionKey: selectedOptionKey, onClick: _onClick, options: options, rootKey: rootKey, testId: testId, showSuffixOnHover: showSuffixOnHover, onCheckboxClick: onCheckboxClick, checkboxesState: checkboxesState, parentHasCheckbox: options[rootNodeKey].hasCheckbox, showCheckboxesForAll: showCheckboxesForAll }));
                case 2:
                    return (React.createElement(TierTwoOption, { key: rootChildKey, option: options[rootChildKey], theme: theme, selectedOptionKey: selectedOptionKey, onClick: _onClick, options: options, rootKey: rootKey, testId: testId, showSuffixOnHover: showSuffixOnHover, onCheckboxClick: onCheckboxClick, checkboxesState: checkboxesState, parentHasCheckbox: options[rootNodeKey].hasCheckbox, showCheckboxesForAll: showCheckboxesForAll }));
                case 1:
                default:
                    return (React.createElement(TierOneOption, { key: rootChildKey, option: options[rootChildKey], theme: theme, selectedOptionKey: selectedOptionKey, onClick: _onClick, options: options, rootKey: rootKey, testId: testId, showSuffixOnHover: showSuffixOnHover, onCheckboxClick: onCheckboxClick, checkboxesState: checkboxesState, parentHasCheckbox: options[rootNodeKey].hasCheckbox, showCheckboxesForAll: showCheckboxesForAll }));
            }
        });
    }
    return null;
};
const SideNavigation = forwardRef((props, forwardedRef) => {
    const { bottomElement = null, theme = "subtle", title = "", options = [], onClick = noop, selectedOptionKey = "", children, containerStyle = {}, onBackClick = noop, isResizable = false, isCollapsible = false, rootKey = "root", showSuffixOnHover = false, testId, onCheckboxClick, checkboxesState, showCheckboxesForAll = false, padding, } = props;
    // convert array of options to key-value pair
    const _options = _.keyBy(options, "key");
    // Minimum sidenav width
    const minOffsetValue = 256;
    const sidebarRef = useRef(null);
    const containerRef = useRef(null);
    const [sliderSubmenuHeader, setSliderSubemenuHeader] = useState();
    const [showSidebar, setShowSidebar] = useState(true);
    const [rootNodeKey, setRootNodeKey] = useState(rootKey);
    const [isResizing, setIsResizing] = useState(false);
    const [sidebarWidth, setSidebarWidth] = useState(minOffsetValue);
    // attaching gsap animation with onBackClick
    const _onBackClick = (key) => {
        if (containerRef && containerRef.current) {
            gsap.from(containerRef.current, {
                x: sidebarWidth * -1,
                ease: "none",
                duration: 0.15,
            });
        }
        onBackClick(key);
    };
    // attaching gsap animation with onClick
    const _onClick = (key) => {
        if (_options[key].isSliderSubmenu &&
            containerRef &&
            containerRef.current) {
            gsap.from(containerRef.current, {
                x: sidebarWidth,
                ease: "none",
                duration: 0.15,
            });
        }
        onClick(key);
    };
    // ============ RESIZING LOGIC STARTS ============
    const startResizing = React.useCallback((mouseDownEvent) => {
        setIsResizing(true);
        const sidebarElement = sidebarRef.current;
        if (sidebarElement) {
            sidebarElement.classList.remove("sidenav-transition");
        }
    }, []);
    const stopResizing = React.useCallback(() => {
        setIsResizing(false);
        const sidebarElement = sidebarRef.current;
        if (sidebarElement) {
            sidebarElement.classList.add("sidenav-transition");
        }
    }, []);
    const resize = React.useCallback((mouseMoveEvent) => {
        if (isResizing && sidebarRef.current) {
            let offset = mouseMoveEvent.clientX -
                sidebarRef.current.getBoundingClientRect().left;
            if (offset > minOffsetValue) {
                setSidebarWidth(offset);
            }
        }
    }, [isResizing]);
    useEffect(() => {
        window.addEventListener("mousemove", resize);
        window.addEventListener("mouseup", stopResizing);
        return () => {
            window.removeEventListener("mousemove", resize);
            window.removeEventListener("mouseup", stopResizing);
        };
    }, [resize, stopResizing]);
    // ============ RESIZING LOGIC ENDS ============
    const sidenavClasses = cx("flex grow h-full overflow-x-visible relative sidenav-transition", showSidebar ? "sidenav-expanded" : "");
    const containerClasses = cx("w-full py-8 box-border overflow-x-visible", !showSidebar ? "hidden" : "");
    const containerWrapperClasses = cx("h-full w-full box-border overflow-x-hidden", {
        "bg-surfaceWhite": theme === "white" || !showSidebar,
        "bg-surfaceSubtle": showSidebar && theme === "subtle",
        "bg-surfaceDark": showSidebar && theme === "dark",
    });
    const sideNavTitleClasses = cx("px-6 py-4 heading-5 line-height-24", theme !== "dark" ? "text-textDefault" : "text-textOn");
    const collapsibleButtonClasses = cx("rounded-full absolute top-10 -right-4", theme !== "dark" ? "bg-surfaceWhite" : "");
    const resizerClasses = cx("sidenav-resizer", {
        "border-borderSubtle": theme === "white" || theme === "subtle",
        "border-borderOnSubtle": theme === "dark",
        "sidenav-resizer-hover-light": isResizable && (theme === "white" || theme === "subtle"),
        "sidenav-resizer-hover-dark": isResizable && theme === "dark",
    });
    // Render deeper level navList asdefault view based on selectedOptionKey
    useEffect(() => {
        var _a;
        if (selectedOptionKey) {
            const targetParentKey = getParentOptionKey(selectedOptionKey, _options, rootKey);
            // TODO: refactor _isDisabled and isOptionSelected
            const _isDisabled = (_a = _options[targetParentKey].isDisabled) !== null && _a !== void 0 ? _a : false;
            const isOptionSelected = selectedOptionKey === targetParentKey; // presumably it will always be false
            setRootNodeKey(targetParentKey);
            setSliderSubemenuHeader(targetParentKey === rootKey
                ? undefined
                : renderSliderSubmenuHeader(_options, targetParentKey, _isDisabled, theme, isOptionSelected, setRootNodeKey, setSliderSubemenuHeader, _onBackClick, rootKey, testId));
        }
    }, [selectedOptionKey, rootKey]);
    // handleSidebarCollapse
    const handleSidebarCollapse = () => {
        setShowSidebar(!showSidebar);
    };
    return (React.createElement(SliderSubmenuContext.Provider, { value: {
            setSliderSubemenuHeader,
            rootNodeKey,
            setRootNodeKey,
            onBackClickCallback: _onBackClick,
        } },
        React.createElement("div", { "data-ds-version": "1.0", ref: sidebarRef, className: sidenavClasses, style: Object.assign({ width: showSidebar ? sidebarWidth : "32px" }, containerStyle), onMouseDown: (e) => e.preventDefault(), "data-test-id": getTestId({
                testId,
                appendText: `sideNavigation-container`,
            }) },
            React.createElement("div", { className: containerWrapperClasses, ref: forwardedRef },
                React.createElement("div", { className: containerClasses, style: { padding: padding }, ref: containerRef },
                    children,
                    sliderSubmenuHeader && (React.createElement("ul", { className: "unstyled-list" },
                        sliderSubmenuHeader,
                        React.createElement(Divider, { theme: theme !== "dark" ? "light" : "dark" }))),
                    title && (React.createElement("div", { dir: "auto", className: sideNavTitleClasses }, title)),
                    React.createElement("ul", { className: "unstyled-list" },
                        React.createElement(SideNavigationOption, { theme: theme, options: _options, rootNodeKey: rootNodeKey, selectedOptionKey: selectedOptionKey, _onClick: _onClick, rootKey: rootKey, showSuffixOnHover: showSuffixOnHover, testId: testId, checkboxesState: checkboxesState, onCheckboxClick: onCheckboxClick, showCheckboxesForAll: showCheckboxesForAll }),
                        bottomElement))),
            React.createElement("div", { className: resizerClasses, onMouseDown: isResizable ? startResizing : noop }),
            isCollapsible && (React.createElement(IconButton, { size: "small", variant: theme === "dark" ? "dark" : "outlined-subtle", icon: showSidebar ? React.createElement(ChevronLeftOutlined, null) : React.createElement(ChevronRightOutlined, null), className: collapsibleButtonClasses, onClick: handleSidebarCollapse })))));
});
const SideNavigationSelector = forwardRef((props, ref) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return (React.createElement(SideNavigationV2, Object.assign({}, propsWithoutLegacy, { ref: ref })));
    }
    return (React.createElement(SideNavigation, Object.assign({}, propsWithoutLegacy, legacyProps, { ref: ref })));
});
SideNavigationSelector.displayName = "SideNavigation";
export { SideNavigationSelector as SideNavigation };
SideNavigation.displayName = "SideNavigation";
//# sourceMappingURL=SideNavigation.js.map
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
import React, { useState, useRef, useEffect } from "react";
import { Dropdown as DROPDOWN } from "antd";
import { ChecklistOverlay, } from "./ChecklistOverlay/ChecklistOverlay";
import ChecklistContext from "./Context/ChecklistContext";
import cx from "classnames";
import { noop, getTestId } from "../../Utils/commonHelpers";
const getDropdownDefaultProps = (_a) => {
    var { children = React.createElement("span", null, " dropdown trigger"), trigger = ["click"], placement = "bottomLeft", destroyPopupOnHide = true, hasMultilineOptions = false } = _a, checklistContainerProps = __rest(_a, ["children", "trigger", "placement", "destroyPopupOnHide", "hasMultilineOptions"]);
    return Object.assign({ children,
        trigger,
        placement,
        destroyPopupOnHide,
        hasMultilineOptions }, checklistContainerProps);
};
function ChecklistDropdown(props) {
    const _a = getDropdownDefaultProps(props), { children, getPopupContainer, scrollContainerRef, onScrollEnd = noop } = _a, checklistContainerProps = __rest(_a, ["children", "getPopupContainer", "scrollContainerRef", "onScrollEnd"]);
    const { options, value, showAllOption, onChange, isSearchEnabled, isConfirmation, checklistLabel, visible = false, showSelectedOptionsOnTop = true, checklistContainerClassName, overlayClassName, sortSelectedOptions, placeholder, testId, hasMultilineOptions = false, size = "medium", onVisibleChange, noResultDescription, isVirtualized = false, width, } = checklistContainerProps;
    const shouldAnimateOnClose = scrollContainerRef ? false : true;
    const [isVisible, setIsVisible] = useState(visible);
    const [menuSize, setMenuSize] = useState(size);
    useEffect(() => {
        setMenuSize(size);
    }, [size]);
    useEffect(() => {
        setIsVisible(visible);
    }, [visible]);
    const checklistOverlayRef = useRef(null);
    const overlay = (React.createElement(ChecklistOverlay, Object.assign({}, checklistContainerProps, { ref: checklistOverlayRef, options: options, value: value, showAllOption: showAllOption, onChange: onChange, isSearchEnabled: isSearchEnabled, isConfirmation: isConfirmation, checklistLabel: checklistLabel, checklistContainerClassName: checklistContainerClassName, showSelectedOptionsOnTop: showSelectedOptionsOnTop, onScrollEnd: onScrollEnd, onVisibleChange: onVisibleChange, sortSelectedOptions: sortSelectedOptions, noResultDescription: noResultDescription, placeholder: placeholder, hasMultilineOptions: hasMultilineOptions, testId: getTestId({ testId, appendText: "checklist" }), isVirtualized: isVirtualized, width: width })));
    function onContainerScroll() {
        if (isVisible) {
            setIsVisible(false);
        }
    }
    if (scrollContainerRef === null || scrollContainerRef === void 0 ? void 0 : scrollContainerRef.current)
        scrollContainerRef.current.onscroll = function () {
            onContainerScroll();
        };
    return (React.createElement(ChecklistContext.Provider, { value: {
            isVisible,
            setIsVisible,
            menuSize,
            setMenuSize,
        } },
        React.createElement("div", { className: "flex", onKeyDown: (e) => {
                if (e.key === "Escape") {
                    setIsVisible(false);
                    e.stopPropagation();
                }
            } },
            React.createElement(DROPDOWN, Object.assign({}, checklistContainerProps, { getPopupContainer: getPopupContainer ? getPopupContainer : (el) => el, overlay: overlay, overlayStyle: { zIndex: 1150 }, onVisibleChange: (vis) => {
                    setIsVisible(vis);
                    if (onVisibleChange)
                        onVisibleChange(vis);
                }, visible: isVisible, overlayClassName: cx({
                    "hide-overlay-forcefully ": !isVisible && !shouldAnimateOnClose,
                }, overlayClassName) }), React.cloneElement(children, {
                isActivated: isVisible,
                onClick: (e) => {
                    if (children.props && children.props.onClick) {
                        children.props.onClick();
                    }
                },
            })))));
}
export { ChecklistDropdown };
//# sourceMappingURL=ChecklistDropdown.js.map
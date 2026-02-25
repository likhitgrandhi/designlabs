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
import { getTestId, noop } from "../../Utils/commonHelpers";
import { useDSContext } from "../../Utils/DSContext";
import { ChecklistDropdownV2, } from "../ChecklistDropdownV2";
import { ChecklistDropdown as ARIAChecklistDropdown, } from "../../components/ChecklistDropdown";
const getDropdownDefaultProps = (_a) => {
    var { children = React.createElement("span", null, " dropdown trigger"), trigger = ["click"], placement = "bottomLeft", destroyPopupOnHide = true } = _a, checklistContainerProps = __rest(_a, ["children", "trigger", "placement", "destroyPopupOnHide"]);
    return Object.assign({ children,
        trigger,
        placement,
        destroyPopupOnHide }, checklistContainerProps);
};
function ChecklistDropdown(props) {
    const _a = getDropdownDefaultProps(props), { children, getPopupContainer, scrollContainerRef, onScrollEnd = noop } = _a, checklistContainerProps = __rest(_a, ["children", "getPopupContainer", "scrollContainerRef", "onScrollEnd"]);
    const { options, value, showAllOption, onChange, isSearchEnabled, isConfirmation, checklistLabel, hasAvatar, visible = false, showSelectedOptionsOnTop = true, checklistContainerClassName, overlayClassName, sortSelectedOptions, placeholder, testId, onVisibleChange, } = checklistContainerProps;
    const shouldAnimateOnClose = scrollContainerRef ? false : true;
    const [isVisible, setIsVisible] = useState(visible);
    useEffect(() => {
        setIsVisible(visible);
    }, [visible]);
    const checklistOverlayRef = useRef(null);
    const overlay = (React.createElement(ChecklistOverlay, Object.assign({}, checklistContainerProps, { ref: checklistOverlayRef, hasAvatar: hasAvatar, options: options, value: value, showAllOption: showAllOption, onChange: onChange, isSearchEnabled: isSearchEnabled, isConfirmation: isConfirmation, checklistLabel: checklistLabel, checklistContainerClassName: checklistContainerClassName, showSelectedOptionsOnTop: showSelectedOptionsOnTop, onScrollEnd: onScrollEnd, sortSelectedOptions: sortSelectedOptions, onVisibleChange: onVisibleChange, placeholder: placeholder, testId: getTestId({ testId, appendText: "checklist" }) })));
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
const ChecklistDropdownSelector = (props) => {
    var _a;
    const { dsVersion, useNewV2 } = props, rest = __rest(props, ["dsVersion", "useNewV2"]);
    const { dsVersion: contextDsVersion, useNewV2ChecklistDropdown: contextUseNewV2ChecklistDropdown, } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    if (finalDsVersion !== "2.0") {
        return React.createElement(ChecklistDropdown, Object.assign({}, rest));
    }
    // Use new ARIA implementation if requested for v2.0
    if (useNewV2 || contextUseNewV2ChecklistDropdown) {
        return React.createElement(ARIAChecklistDropdown, Object.assign({}, rest));
    }
    // Default to old V2 implementation for v2.0
    return React.createElement(ChecklistDropdownV2, Object.assign({}, rest));
};
ChecklistDropdownSelector.displayName = "ChecklistDropdown";
export { ChecklistDropdownSelector as ChecklistDropdown };
//# sourceMappingURL=ChecklistDropdown.js.map
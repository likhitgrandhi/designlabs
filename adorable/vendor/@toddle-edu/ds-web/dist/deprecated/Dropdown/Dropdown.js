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
import React, { useState, useEffect, useMemo, useRef } from "react";
import { Dropdown as AntDropdown } from "antd";
import MenuContext from "../../components/Dropdown/context/MenuContext";
import _ from "lodash";
import composeRefs from "@seznam/compose-react-refs";
const getDropdownDefaultProps = (_a) => {
    var { overlay, children = React.createElement("span", null, " dropdown trigger"), trigger = ["click"], destroyPopupOnHide = true, initialSelectedItem = {} } = _a, rest = __rest(_a, ["overlay", "children", "trigger", "destroyPopupOnHide", "initialSelectedItem"]);
    return Object.assign({ overlay,
        children,
        trigger,
        destroyPopupOnHide,
        initialSelectedItem }, rest);
};
function Dropdown(props) {
    var _a, _b;
    const { visible = false } = props;
    const [isVisible, setIsVisible] = useState(visible);
    const [selectedItem, setSelectedItem] = useState((_a = props.initialSelectedItem) !== null && _a !== void 0 ? _a : {});
    const [showSelection, setShowSelection] = useState(false);
    const [selectionType, setSelectionType] = useState("tick");
    // Why we need a key:
    // - Adding a key forces React to completely remount the component, clearing
    //   stale DOM references and fixing rendering issues (eg: menu not opening on tab switches )
    //
    // Why useMemo with empty dependency array:
    // - Without useMemo, _.uniqueId() would generate a new key on every render,
    //   causing unnecessary remounts and breaking animations
    // - Empty dependency array [] ensures the key only changes when the component
    //   itself is unmounted and remounted
    const dropdownKey = useMemo(() => _.uniqueId("dropdown-"), []);
    const buttonComponents = [
        "Button",
        "ButtonDisclosure",
        "IconButton",
        "IconDisclosure",
        "FilterLabelButton",
    ];
    useEffect(() => {
        var _a;
        setSelectedItem((_a = props.initialSelectedItem) !== null && _a !== void 0 ? _a : {});
    }, [props.initialSelectedItem]);
    useEffect(() => {
        setIsVisible(visible);
    }, [visible]);
    const _c = getDropdownDefaultProps(props), { children, onVisibleChange, getPopupContainer, overlay } = _c, rest = __rest(_c, ["children", "onVisibleChange", "getPopupContainer", "overlay"]);
    let updatedOverlay = overlay;
    if (typeof overlay === "object") {
        updatedOverlay = React.cloneElement(overlay, { isVisible: isVisible });
    }
    const triggerRef = useRef(null);
    const mergedTriggerRef = composeRefs(triggerRef, (_b = children) === null || _b === void 0 ? void 0 : _b.ref);
    const clonedChild = React.cloneElement(children, {
        ref: mergedTriggerRef,
    });
    const menuContextValue = useMemo(() => ({
        selectedItem,
        setSelectedItem,
        showSelection,
        setShowSelection,
        isActivated: isVisible,
        setIsActivated: setIsVisible,
        selectionType,
        setSelectionType,
        triggerRef: mergedTriggerRef,
    }), [selectedItem, showSelection, isVisible, selectionType, mergedTriggerRef]);
    return (React.createElement(MenuContext.Provider, { value: menuContextValue },
        React.createElement("div", { className: "flex", role: "none", onKeyDown: (e) => {
                if (e.key === "Escape") {
                    if (triggerRef.current) {
                        triggerRef.current.focus();
                    }
                    setIsVisible(false);
                    e.stopPropagation();
                }
            } },
            React.createElement(AntDropdown, Object.assign({}, rest, { key: dropdownKey, overlay: updatedOverlay, getPopupContainer: getPopupContainer ? getPopupContainer : (el) => el, onVisibleChange: (isVisible) => {
                    setIsVisible(isVisible);
                    if (onVisibleChange)
                        onVisibleChange(isVisible);
                }, visible: isVisible }), React.cloneElement(clonedChild, _.includes(buttonComponents, clonedChild.type.displayName)
                ? {
                    isActivated: isVisible,
                    "aria-expanded": isVisible,
                    "aria-haspopup": "menu",
                }
                : {})))));
}
export { Dropdown };
//# sourceMappingURL=Dropdown.js.map
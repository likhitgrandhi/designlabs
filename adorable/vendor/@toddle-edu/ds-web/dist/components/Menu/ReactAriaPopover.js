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
import React, { forwardRef } from "react";
import cx from "classnames";
import { Overlay, usePopover, useOverlayPosition, } from "@react-aria/overlays";
import { mergeProps, useObjectRef } from "@react-aria/utils";
import { useDOMRef } from "../../Utils/commonHelpers";
export const ReactAriaPopover = forwardRef((_a, ref) => {
    var { children, state, offset = 8, className, container, menuTriggerRef, placement = "bottom start", triggerRef, getPopupContainer } = _a, props = __rest(_a, ["children", "state", "offset", "className", "container", "menuTriggerRef", "placement", "triggerRef", "getPopupContainer"]);
    const domRef = useDOMRef(ref);
    const objRef = useObjectRef(domRef);
    const { popoverProps, underlayProps } = usePopover(Object.assign(Object.assign({}, props), { triggerRef: triggerRef, popoverRef: objRef, isNonModal: true }), state);
    const { overlayProps } = useOverlayPosition({
        targetRef: menuTriggerRef || triggerRef,
        overlayRef: objRef,
        placement,
        offset,
    });
    const popoverContainerClasses = cx("border-secondary border-1 rounded-2 outline-none", "bg-surface-primary-enabled", "shadow-2-bottom animate-slide-down", className);
    const getPortalContainer = () => {
        if (getPopupContainer)
            return getPopupContainer();
        return container !== null && container !== void 0 ? container : menuTriggerRef === null || menuTriggerRef === void 0 ? void 0 : menuTriggerRef.current;
    };
    return (React.createElement(Overlay, { portalContainer: getPortalContainer() },
        React.createElement("div", Object.assign({}, underlayProps, { className: "underlay" })),
        React.createElement("div", Object.assign({}, mergeProps(overlayProps, popoverProps), { style: Object.assign(Object.assign({}, overlayProps.style), props.style), ref: objRef, className: popoverContainerClasses, tabIndex: -1 }), children)));
});
ReactAriaPopover.displayName = "A11yPopover";
//# sourceMappingURL=ReactAriaPopover.js.map
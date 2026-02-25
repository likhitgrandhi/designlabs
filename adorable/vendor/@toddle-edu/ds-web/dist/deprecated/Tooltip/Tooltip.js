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
import React, { useEffect, useState } from "react";
import RcTooltip from "rc-tooltip";
import cx from "classnames";
import "rc-tooltip/assets/bootstrap.css";
import { useDSContext } from "../../Utils/DSContext";
import { TooltipV2 } from "../../components/Tooltip";
const Tooltip = (props) => {
    var _a;
    const { id, trigger = ["hover", "focus"], placement = "bottom", children, tooltip, theme = "dark", visible = true, showArrow = true, destroyTooltipOnScroll = true, getTooltipContainer, disabledTooltipStyle = {}, zIndex = 1180 } = props, rest = __rest(props, ["id", "trigger", "placement", "children", "tooltip", "theme", "visible", "showArrow", "destroyTooltipOnScroll", "getTooltipContainer", "disabledTooltipStyle", "zIndex"]);
    const [isVisible, setIsVisible] = useState(false);
    const onVisibleChange = (isOpen) => {
        setIsVisible(isOpen && visible);
    };
    const handleScroll = () => {
        setTimeout(() => {
            setIsVisible(false);
        }, 50);
    };
    useEffect(() => {
        if (isVisible && destroyTooltipOnScroll) {
            window.addEventListener("scroll", handleScroll, true);
        }
        return () => window.removeEventListener("scroll", handleScroll, true);
    }, [isVisible]);
    const tooltipComp = React.isValidElement(tooltip) ? (React.createElement("div", { "data-ds-version": "1.0", onClick: (e) => e.stopPropagation(), "aria-hidden": "true", dir: "auto" }, tooltip)) : (React.createElement("div", { "data-ds-version": "1.0", dangerouslySetInnerHTML: { __html: tooltip }, onClick: (e) => e.stopPropagation(), "aria-hidden": "true", dir: "auto" }));
    return (React.createElement(RcTooltip, Object.assign({}, rest, { id: id, overlayClassName: theme === "light" ? "rc-tooltip-light" : "rc-tooltip-dark", placement: placement, trigger: trigger, overlay: tooltipComp, prefixCls: "rc-tooltip", mouseEnterDelay: 0.5, mouseLeaveDelay: 0.2, destroyTooltipOnHide: true, visible: isVisible && !!tooltip, onVisibleChange: onVisibleChange, showArrow: showArrow, zIndex: zIndex, getTooltipContainer: !destroyTooltipOnScroll
            ? getTooltipContainer
                ? getTooltipContainer
                : (el) => el
            : undefined }), ((_a = children === null || children === void 0 ? void 0 : children.props) === null || _a === void 0 ? void 0 : _a.disabled) ? (React.createElement("div", { className: "cursor-not-allowed", style: disabledTooltipStyle }, React.cloneElement(children, {
        className: cx(children.props.className, "pointer-events-none"),
    }))) : (children)));
};
const TooltipSelector = (props) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    if (finalDsVersion === "2.0") {
        return React.createElement(TooltipV2, Object.assign({}, rest));
    }
    return React.createElement(Tooltip, Object.assign({}, rest));
};
export { TooltipSelector as Tooltip };
//# sourceMappingURL=Tooltip.js.map
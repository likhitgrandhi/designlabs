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
import React, { useEffect, useRef } from "react";
import { Menu } from "antd";
import cx from "classnames";
import { Tooltip } from "../../Tooltip";
import { DropdownSubMenu as DropdownSubMenuV2, } from "../../../components/Dropdown";
import { useDSContext } from "../../../Utils/DSContext";
const { SubMenu } = Menu;
function DropdownSubMenu(_a) {
    var { children, disabled = false, title, icon, subText, hasMultilineOptions, itemTitleContainerStyle, disabledTooltip, tooltipPlacement = "bottomLeft" } = _a, rest = __rest(_a, ["children", "disabled", "title", "icon", "subText", "hasMultilineOptions", "itemTitleContainerStyle", "disabledTooltip", "tooltipPlacement"]);
    const titleRef = useRef(null);
    const subTitleRef = useRef(null);
    let [showTooltipOnTitle, setShowTooltipOnTitle] = React.useState(false);
    let [showTooltipOnSubtitle, setShowTooltipOnSubtitle] = React.useState(false);
    useEffect(() => {
        if (titleRef && titleRef.current) {
            const titleElement = titleRef === null || titleRef === void 0 ? void 0 : titleRef.current;
            if (titleElement.scrollWidth > (titleElement === null || titleElement === void 0 ? void 0 : titleElement.offsetWidth)) {
                setShowTooltipOnTitle(true);
            }
        }
    }, [children]);
    useEffect(() => {
        if (subTitleRef && subTitleRef.current) {
            const subTitleElement = subTitleRef === null || subTitleRef === void 0 ? void 0 : subTitleRef.current;
            if (subTitleElement.scrollWidth > (subTitleElement === null || subTitleElement === void 0 ? void 0 : subTitleElement.offsetWidth)) {
                setShowTooltipOnSubtitle(true);
            }
        }
    }, [subText]);
    const subMenuClasses = cx("group/option dropdown-submenu", {
        "dropdown-submenu-disabled text-textDisabled hover:bg-surfaceDisabled": disabled,
        "text-textSubtle hover:text-textDefault hover:bg-surfaceHover": !disabled,
    });
    const subMenuContentClasses = cx("flex flex-col max-w-[320px] w-full", disabled
        ? "group-hover/option:text-textDisabled text-textDisabled"
        : "group-hover/option:text-textDefault text-textSubtle");
    const iconClasses = cx("mr-2 shrink-0", disabled
        ? "group-hover/option:!text-textDisabled"
        : "group-hover/option:!text-textDefault !text-iconSubtle");
    const subMenuTitleClasses = cx("text-body-1", {
        truncate: !hasMultilineOptions,
    });
    const subTextClasses = cx("text-body-3 mt-1", {
        truncate: !hasMultilineOptions,
        "whitespace-normal": hasMultilineOptions,
    });
    const subMenuOption = (React.createElement("span", { className: subMenuContentClasses },
        React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, tooltip: title, placement: tooltipPlacement, visible: !disabled && showTooltipOnTitle },
            React.createElement("span", { dir: "auto", className: subMenuTitleClasses, ref: titleRef }, title)),
        subText && (React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, tooltip: subText, placement: tooltipPlacement, visible: !disabled && showTooltipOnSubtitle },
            React.createElement("span", { dir: "auto", className: subTextClasses, ref: subTitleRef }, subText)))));
    return (React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, tooltip: disabledTooltip, placement: tooltipPlacement, visible: disabled, align: {
            offset: ["left", "right", "top", "bottom"].includes(tooltipPlacement)
                ? []
                : [16, 0],
        } },
        React.createElement(SubMenu, Object.assign({}, rest, { title: subMenuOption, disabled: disabled, className: subMenuClasses, style: itemTitleContainerStyle, popupOffset: [0, -13], icon: icon &&
                React.cloneElement(icon, {
                    className: iconClasses,
                    size: "xx-small",
                    disabled,
                }) }), children)));
}
const DropdownSubMenuSelector = (props) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    if (finalDsVersion === "2.0") {
        return React.createElement(DropdownSubMenuV2, Object.assign({}, rest));
    }
    return React.createElement(DropdownSubMenu, Object.assign({}, rest));
};
export { DropdownSubMenuSelector as DropdownSubMenu };
//# sourceMappingURL=DropdownSubMenu.js.map
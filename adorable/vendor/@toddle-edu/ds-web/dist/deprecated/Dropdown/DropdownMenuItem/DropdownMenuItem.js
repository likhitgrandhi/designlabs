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
import React, { useRef } from "react";
import { Menu } from "antd";
import { TickLargeOutlined } from "@toddle-edu/ds-icons";
import cx from "classnames";
import { useMenuContext } from "../../../components/Dropdown/context/MenuContext";
import { RadioButton } from "../../RadioButton";
import { getTestId, noop } from "../../../Utils/commonHelpers";
import { Tooltip } from "../../Tooltip";
import useTooltipVisibilityObserver from "../../../hooks/useTooltipVisibilityObserver";
const { Item } = Menu;
import { DropdownMenuItem as DropdownMenuItemV2, } from "../../../components/Dropdown";
import { useDSContext } from "../../../Utils/DSContext";
function DropdownMenuItem(_a) {
    var { children, disabled = false, isDestructive = false, icon, customTestId, dropdownName = "dropdownMenu", onClick = noop, disabledTooltip, hasMultilineOptions = false, itemTitleContainerStyle = {}, style = {}, subText, isArchived, nextOption, tooltipPlacement = "bottomLeft", suffix, testId } = _a, rest = __rest(_a, ["children", "disabled", "isDestructive", "icon", "customTestId", "dropdownName", "onClick", "disabledTooltip", "hasMultilineOptions", "itemTitleContainerStyle", "style", "subText", "isArchived", "nextOption", "tooltipPlacement", "suffix", "testId"]);
    const menuContextConsumer = useMenuContext();
    const { selectedItem, selectionType = "tick", showSelection = false, } = menuContextConsumer;
    const { eventKey } = rest;
    const itemClasses = cx(icon ? "flex" : "block", "text-body-1 !pl-4 !pr-4 group/option", {
        "text-textDisabled bg-surfaceDisabled hover:bg-surfaceDisabled": disabled,
        "text-interactiveOneDefault hover:bg-toddleBG2 hover:text-interactiveOneHover": isDestructive && !disabled,
        "hover:bg-surfaceHover": !isDestructive && !disabled,
        "border-b-1": isArchived && (nextOption === null || !(nextOption === null || nextOption === void 0 ? void 0 : nextOption.isArchived)),
    }, isArchived ? "archived border-borderSubtle border-t-1" : "", isArchived && !disabled ? "hover:archived-hover" : "");
    // add max-width here for truncate function to work
    const contentClasses = cx({
        "text-textDisabled": disabled,
        "text-interactiveOneDefault group-hover/option:text-interactiveOneHover": !disabled && isDestructive,
        "group-hover/option:text-textDefault text-textSubtle": !disabled && !isDestructive,
    });
    const titleClasses = cx({
        "whitespace-normal": hasMultilineOptions,
        truncate: !hasMultilineOptions,
    });
    const subTextClasses = cx("text-body-3", "block", {
        truncate: !hasMultilineOptions,
        "mt-1": children,
    });
    const iconClasses = cx("shrink-0", (icon === null || icon === void 0 ? void 0 : icon.type.displayName) !== "Avatar"
        ? isDestructive && !disabled
            ? "group-hover/option:!text-interactiveOneHover !text-interactiveOneDefault"
            : disabled
                ? "!text-iconDisabled"
                : "group-hover/option:!text-iconHover !text-iconSubtle"
        : "");
    const menuItemClasses = cx("flex", (subText || hasMultilineOptions) && selectionType == "radio"
        ? "items-flex-start"
        : "items-center", { "justify-between": selectionType == "tick" });
    const titleRef = useRef(null);
    const subTitleRef = useRef(null);
    const showTooltipOnTitle = useTooltipVisibilityObserver({
        elementRef: titleRef,
        dependencies: [children],
    });
    const showTooltipOnSubtitle = useTooltipVisibilityObserver({
        elementRef: subTitleRef,
        dependencies: [subText],
    });
    const showTickSelection = showSelection && selectionType === "tick";
    const menuItem = (React.createElement("span", { className: menuItemClasses },
        showSelection && selectionType === "radio" && !icon && (React.createElement("span", { className: subText || hasMultilineOptions ? " pr-2" : "pr-2" },
            React.createElement(RadioButton, { checked: (selectedItem === null || selectedItem === void 0 ? void 0 : selectedItem.key) === eventKey, disabled: disabled, onChange: () => { } }))),
        React.createElement("span", { style: itemTitleContainerStyle, className: cx("flex flex-col grow w-full max-w-[320px]", contentClasses) },
            children && (React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, tooltip: children, placement: tooltipPlacement, visible: !disabled && showTooltipOnTitle },
                React.createElement("span", { dir: "auto", className: titleClasses, ref: titleRef }, children))),
            subText && (React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, tooltip: subText, placement: tooltipPlacement, visible: !disabled && showTooltipOnSubtitle },
                React.createElement("span", { dir: "auto", className: subTextClasses, ref: subTitleRef }, subText)))),
        (showTickSelection || suffix) && (React.createElement("span", { className: "flex items-center ml-2 shrink-0 min-h-5 min-w-5" }, (selectedItem === null || selectedItem === void 0 ? void 0 : selectedItem.key) === eventKey && showTickSelection ? (React.createElement(TickLargeOutlined, { className: iconClasses })) : (suffix)))));
    const getAriaProps = () => {
        const isSelected = (selectedItem === null || selectedItem === void 0 ? void 0 : selectedItem.key) === eventKey;
        const isRadioType = selectionType === "radio";
        const role = isRadioType ? "menuitemradio" : "menuitem";
        const ariaProps = {
            role,
        };
        if (isRadioType) {
            ariaProps["aria-checked"] = isSelected;
        }
        if (isSelected) {
            ariaProps["aria-current"] = "page";
        }
        return ariaProps;
    };
    return (React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, visible: disabled && disabledTooltip ? true : false, tooltip: disabledTooltip, placement: tooltipPlacement, align: {
            offset: ["left", "right", "top", "bottom"].includes(tooltipPlacement)
                ? []
                : [16, 0],
        } },
        React.createElement(Item, Object.assign({}, rest, getAriaProps(), { className: itemClasses, disabled: disabled, "data-test-id": customTestId !== null && customTestId !== void 0 ? customTestId : getTestId({ testId, appendText: eventKey }), "data-focus-id": eventKey, icon: icon &&
                React.cloneElement(icon, {
                    className: cx("mr-2", iconClasses),
                    size: icon.props.size || "xx-small",
                }), style: hasMultilineOptions ? Object.assign(Object.assign({}, style), itemTitleContainerStyle) : style }), menuItem)));
}
const DropdownMenuItemSelector = (props) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    if (finalDsVersion === "2.0") {
        return React.createElement(DropdownMenuItemV2, Object.assign({}, rest));
    }
    return React.createElement(DropdownMenuItem, Object.assign({}, rest));
};
export { DropdownMenuItemSelector as DropdownMenuItem };
//# sourceMappingURL=DropdownMenuItem.js.map
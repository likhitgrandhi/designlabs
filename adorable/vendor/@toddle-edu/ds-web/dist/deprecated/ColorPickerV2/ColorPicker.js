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
import { IconDisclosureV2 } from "../../components/Button";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { defaultColorPaletteV2 } from "./Util/constants";
import { getTestId } from "../../Utils/commonHelpers";
import ColorDrop from "./ColorDrop";
import cx from "classnames";
import { Dropdown, DropdownMenu } from "../../components/Dropdown";
import _ from "lodash";
import { MinusOutlined } from "@toddle-edu/ds-icons";
import { elevations } from "@toddle-edu/ds-theme";
import { Label } from "../../components/Label";
const SectionElement = "section";
const LIElement = "li";
const NAVIGATION_KEYS = new Set([
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "Tab",
    "Escape",
    "Enter",
    " ",
]);
const COLUMNS = 5;
export const MinusSquareOutlined = ({ theme, className }) => {
    const MinusOutlinedWrapperClasses = cx("flex items-center", className);
    const iconvariant = theme === "dark" ? "on" : "subtle";
    return (React.createElement("div", { className: MinusOutlinedWrapperClasses },
        React.createElement(MinusOutlined, { className: "border-1 rounded-1", variant: iconvariant, size: "xxx-small" })));
};
const ClearActionMenuItem = ({ theme }) => {
    const allowNoColorClasses = cx("flex py-2 px-3 gap-2 items-center hover:bg-surface-primary-hover cursor-pointer", theme === "dark" && "text-primary");
    return (React.createElement("div", { className: allowNoColorClasses },
        React.createElement(MinusSquareOutlined, { className: "p-0.5", theme: theme }),
        React.createElement("span", { className: "text-body" }, "Clear")));
};
export const ColorPickerV2 = (props) => {
    const { isCompact = false, testId, type = "outlined", theme = "light", disabled = false, colorPalette = defaultColorPaletteV2, allowNoColor = false, overlayClass = "", className, selectedColor, getPopupContainer, onColorChange = () => { }, label, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, _internalPropChildren } = props, rest = __rest(props, ["isCompact", "testId", "type", "theme", "disabled", "colorPalette", "allowNoColor", "overlayClass", "className", "selectedColor", "getPopupContainer", "onColorChange", "label", "aria-label", "aria-labelledby", "_internalPropChildren"]);
    const [visible, setVisible] = useState(false);
    const [focusedIndex, setFocusedIndex] = useState(-1);
    const [prevFocusedIndex, setPrevFocusedIndex] = useState(null);
    const triggerButtonRef = useRef(null);
    const allowNoColorRef = useRef(null);
    useEffect(() => {
        if (!allowNoColor && !selectedColor)
            onColorChange(colorPalette[0]);
    }, [selectedColor]);
    const getTriggerButtonIconColor = () => {
        const triggerButtonIconColor = allowNoColor && !selectedColor
            ? ""
            : selectedColor || colorPalette[0].color;
        return triggerButtonIconColor;
    };
    const dropdownClasses = cx("!pt-3", { dark: theme === "dark" }, allowNoColor ? "!pb-1" : "!pb-3");
    const colorTrayClasses = cx("grid items-center grid-cols-5 px-3 gap-3 w-max", allowNoColor && "!pb-3", overlayClass);
    const colorDropClass = cx("flex items-center justify-center pointer-events-none", className);
    const dividerClasses = cx("flex flex-col border-t-1 border-secondary mb-1");
    const iconButtonSize = isCompact ? "small" : "medium";
    useEffect(() => {
        if (!visible)
            return;
        setFocusedIndex(() => {
            const selectedIndex = colorPalette.findIndex((colorObject) => colorObject.color === selectedColor);
            const indexToFocus = selectedIndex === -1 ? 0 : selectedIndex;
            return indexToFocus;
        });
    }, [selectedColor, visible]);
    const handleGridKeyDown = (e) => {
        var _a, _b, _c;
        if (!NAVIGATION_KEYS.has(e.key))
            return;
        const isShiftTab = e.key === "Tab" && e.shiftKey;
        if (isShiftTab) {
            e.preventDefault();
            setVisible(false);
            (_a = triggerButtonRef.current) === null || _a === void 0 ? void 0 : _a.focus();
            return;
        }
        if (e.key === "Tab" && allowNoColor) {
            setPrevFocusedIndex(focusedIndex);
            setFocusedIndex(-1);
            (_b = allowNoColorRef.current) === null || _b === void 0 ? void 0 : _b.focus();
            return;
        }
        if (e.key === "Tab") {
            setVisible(false);
            return;
        }
        if (e.key === "Escape") {
            setVisible(false);
            (_c = triggerButtonRef.current) === null || _c === void 0 ? void 0 : _c.focus();
            return;
        }
        e.preventDefault();
        setFocusedIndex((prev) => {
            var _a;
            const totalItems = colorPalette.length;
            let nextIndex = prev;
            const isLastInColumn = (index) => index + COLUMNS >= totalItems;
            const isFirstInColumn = (index) => index - COLUMNS < 0;
            switch (e.key) {
                case "ArrowRight":
                    return (prev + 1) % totalItems;
                case "ArrowLeft":
                    return (prev - 1 + totalItems) % totalItems;
                case "ArrowDown":
                    nextIndex = prev + COLUMNS;
                    if (isLastInColumn(prev)) {
                        return (nextIndex %= COLUMNS);
                    }
                    else {
                        return nextIndex;
                    }
                case "ArrowUp":
                    if (isFirstInColumn(prev)) {
                        const rows = Math.floor((totalItems - 1) / COLUMNS);
                        nextIndex = prev + rows * COLUMNS;
                        if (nextIndex >= totalItems) {
                            nextIndex -= COLUMNS;
                        }
                    }
                    else {
                        nextIndex = prev - COLUMNS;
                    }
                    return nextIndex;
                case "Enter":
                case " ": {
                    e.stopPropagation();
                    const selectedColor = colorPalette[prev];
                    onColorChange(selectedColor);
                    setVisible(false);
                    (_a = triggerButtonRef.current) === null || _a === void 0 ? void 0 : _a.focus();
                    return prev;
                }
                default:
                    return prev;
            }
        });
    };
    const handleNoColorKeyDown = (e) => {
        var _a, _b;
        switch (e.key) {
            case "Tab":
                if (!e.shiftKey) {
                    setVisible(false);
                }
                else {
                    e.preventDefault();
                    if (focusedIndex === -1 && prevFocusedIndex !== null) {
                        setFocusedIndex(prevFocusedIndex);
                    }
                }
                break;
            case "Enter":
            case " ":
                e.preventDefault();
                e.stopPropagation();
                if (!e.shiftKey) {
                    onColorChange({ color: "" });
                    setVisible(false);
                    (_a = triggerButtonRef.current) === null || _a === void 0 ? void 0 : _a.focus();
                }
                break;
            case "Escape":
                setVisible(false);
                (_b = triggerButtonRef.current) === null || _b === void 0 ? void 0 : _b.focus();
                break;
            default:
                break;
        }
    };
    const triggerButton = (React.createElement(IconDisclosureV2, { variant: "neutral", type: type, size: iconButtonSize, ref: triggerButtonRef, "aria-label": ariaLabel || label || "Choose a Color", "aria-labelledby": ariaLabelledBy, "aria-describedby": "selected-color-label", icon: React.createElement(ColorDrop, { color: getTriggerButtonIconColor(), isSelected: false, usedInTrigger: true, className: colorDropClass, isCompact: isCompact, theme: theme }), testId: getTestId({ testId, appendText: "color-picker" }) }));
    const selectedColorLabel = useMemo(() => {
        var _a;
        if (allowNoColor && !selectedColor) {
            return "no color";
        }
        const colorObject = colorPalette.find((color) => color.color === selectedColor);
        return (_a = colorObject === null || colorObject === void 0 ? void 0 : colorObject["aria-label"]) !== null && _a !== void 0 ? _a : "no color";
        // if we add colorPalette here, it will cause unnecessary re-renders
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedColor, allowNoColor]);
    const colorMenu = (React.createElement(DropdownMenu, { className: dropdownClasses, theme: theme, "aria-label": "Color picker", focusOverlay: false, style: Object.assign({}, elevations["elevation-2B"]), onKeyDown: (e) => {
            if (e.key === "Tab") {
                e.stopPropagation();
            }
        } },
        React.createElement(SectionElement, { role: "group", "aria-label": "Color options", className: colorTrayClasses }, _.map(colorPalette, (colorObject, index) => {
            var _a;
            return (React.createElement("div", { role: "menuitemradio", tabIndex: -1, "aria-label": (_a = colorObject["aria-label"]) !== null && _a !== void 0 ? _a : "Color option", key: colorObject.color, onClick: () => {
                    var _a;
                    onColorChange(colorObject);
                    setVisible(false);
                    (_a = triggerButtonRef.current) === null || _a === void 0 ? void 0 : _a.focus();
                }, onKeyDown: () => { }, "aria-checked": selectedColor === colorObject.color },
                React.createElement(ColorDrop, { color: colorObject.color, "data-test-id": getTestId({
                        testId,
                        appendText: `color-picker-menu-item-${colorObject.color}`,
                    }), usedInTrigger: false, isSelected: selectedColor === colorObject.color, theme: theme, isFocused: focusedIndex === index, handleGridKeyDown: handleGridKeyDown })));
        })),
        allowNoColor && (React.createElement(SectionElement, { role: "group" },
            React.createElement(LIElement, { "aria-hidden": true, className: dividerClasses }),
            React.createElement(LIElement, { style: {
                    gridColumn: "span 5",
                }, ref: allowNoColorRef, className: "keyboard-focus-ring", tabIndex: 0, onKeyDown: handleNoColorKeyDown, onClick: () => {
                    var _a;
                    onColorChange({ color: "" });
                    setVisible(false);
                    (_a = triggerButtonRef.current) === null || _a === void 0 ? void 0 : _a.focus();
                }, role: "menuitemradio", "aria-checked": selectedColor === "" || selectedColor === null },
                React.createElement(ClearActionMenuItem, { theme: theme }))))));
    const _getPopupContainer = useMemo(() => {
        if (getPopupContainer) {
            return getPopupContainer;
        }
        return (triggerNode) => triggerNode.parentElement;
    }, [getPopupContainer]);
    return (React.createElement(React.Fragment, null,
        React.createElement("span", { "aria-hidden": true, id: "selected-color-label", className: "sr-only" },
            selectedColorLabel,
            " is selected"),
        React.createElement("div", { className: "space-y-2", "data-ds-version": "2.0" },
            React.createElement(Label, Object.assign({}, rest, { label: label })),
            React.createElement(Dropdown, { visible: visible, onVisibleChange: (visible) => {
                    setVisible(visible);
                }, className: theme, getPopupContainer: _getPopupContainer, overlay: colorMenu, disabled: disabled, align: { offset: [0, 8] } }, React.isValidElement(_internalPropChildren)
                ? _internalPropChildren
                : triggerButton))));
};
ColorPickerV2.displayName = "ColorPickerV2";
//# sourceMappingURL=ColorPicker.js.map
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
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Dropdown, DropdownMenu } from "../Dropdown";
import _ from "lodash";
import cx from "classnames";
import { getTestId, noop, splitLegacyProps } from "../../Utils/commonHelpers";
import ColorDrop from "./ColorDrop";
import { ButtonDisclosure } from "../Button";
import { defaultColorPalette } from "./Util/constants";
import { ColorPickerV2 } from "../ColorPickerV2";
import { ColorPickerV3, } from "../../components/ColorPicker";
import { useDSContext } from "../../Utils/DSContext";
const InputWrapperSizeStyleMap = {
    medium: "w-5 h-5",
};
const ColorPicker = (props) => {
    const { size = "medium", disabled = false, selectedColor, variant = "plain-default", onColorChange = noop, overlayClass = "", allowNoColor = false, colorPalette = defaultColorPalette, getPopupContainer, shape = "circle", className, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, testId, } = props;
    const [visible, setVisible] = useState(false);
    const triggerButtonRef = useRef(null);
    useEffect(() => {
        if (!allowNoColor && !selectedColor)
            onColorChange(colorPalette[0]);
    }, [selectedColor]);
    useEffect(() => {
        if (allowNoColor)
            colorPalette[colorPalette.length - 1] = { color: "" };
    }, [allowNoColor]);
    const dropdownBtnClass = size == "medium" ? "pl-3 pr-2" : "pr-1 pl-2";
    const colorDropClass = cx("flex items-center justify-center pointer-events-none", InputWrapperSizeStyleMap[size], className);
    const colorTrayClasses = cx("grid items-center", shape === "circle" ? "px-4 py-4 gap-4" : "p-2", shape === "square"
        ? "grid-cols-6"
        : colorPalette.length <= 12
            ? "grid-cols-4"
            : "grid-cols-5", overlayClass);
    const getAriaLabel = (colorObj, index) => {
        if (allowNoColor && index === colorPalette.length - 1) {
            return "Clear Selection";
        }
        return colorObj["aria-label"] || "Color option";
    };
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
    const colorTray = (React.createElement(DropdownMenu, { className: colorTrayClasses, "aria-label": "Color picker" }, _.map(colorPalette, (obj, index) => (React.createElement("div", { key: obj.color, onClick: () => {
            var _a;
            onColorChange(obj);
            setVisible(false);
            (_a = triggerButtonRef.current) === null || _a === void 0 ? void 0 : _a.focus();
        }, "data-test-id": getTestId({
            testId,
            appendText: `color-picker-menu-item-${obj.color}`,
        }), role: "menuitemradio", tabIndex: -1, "aria-label": getAriaLabel(obj, index), onKeyDown: () => { }, "aria-checked": selectedColor === obj.color },
        React.createElement(ColorDrop, { color: obj.color, isSelected: obj.color === selectedColor, shape: shape, colorDropSize: size === "medium" ? 20 : 16 }))))));
    const _getPopupContainer = React.useMemo(() => {
        if (getPopupContainer) {
            return getPopupContainer;
        }
        return (triggerNode) => triggerNode.parentElement;
    }, [getPopupContainer]);
    return (React.createElement(React.Fragment, null,
        React.createElement("span", { "aria-hidden": true, id: "selected-color-label", className: "sr-only" },
            selectedColorLabel,
            " is selected"),
        React.createElement(Dropdown, { visible: visible, disabled: disabled, placement: "bottomRight", onVisibleChange: (visible) => {
                setVisible(visible);
            }, overlay: colorTray, getPopupContainer: _getPopupContainer },
            React.createElement(ButtonDisclosure, { ref: triggerButtonRef, size: size, variant: variant, className: dropdownBtnClass, testId: getTestId({ testId, appendText: "color-picker" }), "aria-label": ariaLabel !== null && ariaLabel !== void 0 ? ariaLabel : "Choose a color", "aria-labelledby": ariaLabelledBy, "aria-describedby": "selected-color-label" },
                React.createElement(ColorDrop, { shape: shape, isSelected: false, colorDropSize: 16, className: colorDropClass, color: allowNoColor && !selectedColor
                        ? ""
                        : selectedColor || colorPalette[0].color, noColorSvgSize: size == "medium" ? "xx-small" : "xxx-small" })))));
};
const ColorPickerSelector = (props) => {
    var _a;
    const { dsVersion, useNewV2 } = props, rest = __rest(props, ["dsVersion", "useNewV2"]);
    const { dsVersion: contextDsVersion, useNewV2ColorPicker: contextUseNewV2ColorPicker, } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion !== "2.0") {
        return (React.createElement(ColorPicker, Object.assign({}, propsWithoutLegacy, legacyProps)));
    }
    // Use new v3 implementation if requested for v2.0
    if (useNewV2 || contextUseNewV2ColorPicker) {
        return React.createElement(ColorPickerV3, Object.assign({}, propsWithoutLegacy));
    }
    // Default to old V2 implementation for v2.0
    return React.createElement(ColorPickerV2, Object.assign({}, propsWithoutLegacy));
};
export { ColorPickerSelector as ColorPicker };
//# sourceMappingURL=ColorPicker.js.map
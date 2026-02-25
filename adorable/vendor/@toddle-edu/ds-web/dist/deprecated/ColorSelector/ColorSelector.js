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
import React from "react";
import { TextInput } from "../../deprecated/TextInput";
import { defaultColorPalette } from "../ColorPicker/Util/constants";
import { ColorPicker } from "../../deprecated/ColorPicker";
import { getTestId, noop } from "../../Utils/commonHelpers";
export const ColorSelector = (_a) => {
    var { size = "x-large", disabled = false, colorPalette = defaultColorPalette, value = "", onInputChange = noop, selectedColor, onColorChange = noop, allowNoColor = false, getPopupContainer, lang, testId } = _a, rest = __rest(_a, ["size", "disabled", "colorPalette", "value", "onInputChange", "selectedColor", "onColorChange", "allowNoColor", "getPopupContainer", "lang", "testId"]);
    return (React.createElement(TextInput, Object.assign({}, rest, { value: value, disabled: disabled, onChange: onInputChange, size: size, trailingIcon: React.createElement(ColorPicker, { colorPalette: colorPalette, onColorChange: onColorChange, selectedColor: selectedColor, size: size == "x-large" ? "medium" : "small", disabled: disabled, allowNoColor: allowNoColor, getPopupContainer: getPopupContainer, testId: testId }), testId: getTestId({ testId, appendText: "color-selector" }) })));
};
ColorSelector.displayName = "ColorSelector";
//# sourceMappingURL=ColorSelector.js.map
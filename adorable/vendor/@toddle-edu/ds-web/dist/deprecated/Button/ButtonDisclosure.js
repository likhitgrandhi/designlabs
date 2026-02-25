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
import { CaretDownFilled, CaretUpFilled, } from "@toddle-edu/ds-icons";
import { Button } from "./Button";
import { getUpIconVariantForButton, getDownIconVariantForButton, splitLegacyProps, } from "../../Utils/commonHelpers";
import { ButtonDisclosureV2, isV2CompatibleVariant, } from "../../components/Button";
import { useDSContext } from "../../Utils/DSContext";
const ButtonDisclosureIconSizeMap = {
    small: "xxx-small",
    medium: "xx-small",
    large: "xx-small",
};
const ButtonDisclosure = forwardRef((props, ref) => {
    const { size = "medium", isActivated = false, disabled, variant = "primary", children, testId, shouldStopPropagation = false, theme = "light", dsVersion = "1.0" } = props, rest = __rest(props, ["size", "isActivated", "disabled", "variant", "children", "testId", "shouldStopPropagation", "theme", "dsVersion"]);
    const caretIconSize = ButtonDisclosureIconSizeMap[size];
    const rightIcon = isActivated ? (React.createElement(CaretUpFilled, { variant: getUpIconVariantForButton(variant), disabled: disabled, size: caretIconSize, theme: theme })) : (React.createElement(CaretDownFilled, { variant: getDownIconVariantForButton(variant), disabled: disabled, size: caretIconSize, theme: theme }));
    return (React.createElement(Button, Object.assign({}, rest, { ref: ref, disabled: disabled, variant: variant, size: size, isActivated: isActivated, rightIcon: rightIcon, testId: testId, shouldStopPropagation: shouldStopPropagation, theme: theme, dsVersion: dsVersion, "aria-expanded": isActivated }), children));
});
ButtonDisclosure.displayName = "ButtonDisclosure";
const ButtonDisclosureSelector = forwardRef((props, ref) => {
    var _a;
    const { dsVersion: contextDsVersion } = useDSContext();
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const variantV2 = isV2CompatibleVariant(rest === null || rest === void 0 ? void 0 : rest.variant);
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return (React.createElement(ButtonDisclosureV2, Object.assign({}, propsWithoutLegacy, { variant: variantV2, ref: ref })));
    }
    return (React.createElement(ButtonDisclosure, Object.assign({}, propsWithoutLegacy, { ref: ref }, legacyProps)));
});
export { ButtonDisclosureSelector as ButtonDisclosure };
ButtonDisclosureSelector.displayName = "ButtonDisclosure";
//# sourceMappingURL=ButtonDisclosure.js.map
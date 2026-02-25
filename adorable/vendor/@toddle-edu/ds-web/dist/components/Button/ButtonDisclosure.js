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
import { ButtonV2 } from "./Button";
import { iconVariantMapForButton, iconVariantMapForButtonActivated, } from "./helpers/ButtonV2CommonStyles";
const ButtonDisclosureV2IconSizeMap = {
    large: "x-small",
    medium: "xx-small",
    small: "xxx-small",
    "x-small": "xxxx-small",
};
export const ButtonDisclosureV2 = forwardRef((props, ref) => {
    const { size = "medium", isActivated = false, disabled, variant = "primary", children, testId, shouldStopPropagation = false, type = "fill" } = props, rest = __rest(props, ["size", "isActivated", "disabled", "variant", "children", "testId", "shouldStopPropagation", "type"]);
    const caretIconSize = ButtonDisclosureV2IconSizeMap[size];
    const getIconClasses = () => {
        if (disabled)
            return "icon-disabled";
        else if (isActivated)
            return iconVariantMapForButtonActivated[variant][type];
        else
            return iconVariantMapForButton[variant][type];
    };
    const getCaratDownIconClasses = () => {
        const isNeutralPlainOrOutlined = variant === "neutral" && (type === "outlined" || type === "plain");
        if (disabled)
            return "icon-disabled";
        else if (isNeutralPlainOrOutlined)
            return "icon-secondary group-hover/btn:icon-hover";
        else
            return getIconClasses();
    };
    const rightIcon = isActivated ? (React.createElement(CaretUpFilled, { className: getIconClasses(), disabled: disabled, size: caretIconSize })) : (React.createElement(CaretDownFilled, { className: getCaratDownIconClasses(), disabled: disabled, size: caretIconSize }));
    return (React.createElement(ButtonV2, Object.assign({}, rest, { ref: ref, disabled: disabled, variant: variant, type: type, size: size, isActivated: isActivated, rightIcon: rightIcon, testId: testId, shouldStopPropagation: shouldStopPropagation, "aria-expanded": isActivated }), children));
});
ButtonDisclosureV2.displayName = "ButtonDisclosure";
//# sourceMappingURL=ButtonDisclosure.js.map
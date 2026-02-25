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
// TODO: absolute import for Utils
import { noop, IconButtonIconSizeMap, IconVariantForButtonMap, IconVariantActivatedForButtonMap, CompactIconButtonIconSizeMap, splitLegacyProps, } from "../../Utils/commonHelpers";
import { IconButton } from "./IconButton";
import { CaretDownFilled, CaretUpFilled, } from "@toddle-edu/ds-icons";
import { IconDisclosureV2, isV2CompatibleVariant, getIconName, } from "../../components/Button";
import { useDSContext } from "../../Utils/DSContext";
const IconDisclosure = forwardRef((_a, ref) => {
    var { size = "medium", onClick = noop, variant = "primary", disabled = false, icon, style = {}, isActivated = false, testId, shouldStopPropagation = false, theme = "light", isCompact = false } = _a, rest = __rest(_a, ["size", "onClick", "variant", "disabled", "icon", "style", "isActivated", "testId", "shouldStopPropagation", "theme", "isCompact"]);
    const combinedIconProps = {
        icon,
        disabled,
        size: (icon === null || icon === void 0 ? void 0 : icon.props.size) ||
            (isCompact
                ? CompactIconButtonIconSizeMap[size]
                : IconButtonIconSizeMap[size]) ||
            "xx-small",
        variant,
        isActivated,
        buttonVariant: variant,
        theme: theme,
    };
    // use explicit prop or fallback to icon name
    const ariaLabel = rest["aria-label"] || (icon && getIconName(icon));
    return (React.createElement(IconButton, Object.assign({}, rest, { "aria-label": ariaLabel, icon: React.createElement(CombinedIcons, Object.assign({}, combinedIconProps)), size: size, onClick: onClick, theme: theme, variant: variant, style: Object.assign({ width: "unset" }, style), ref: ref, disabled: disabled, isActivated: isActivated, testId: testId, shouldStopPropagation: shouldStopPropagation, isCompact: isCompact, "aria-expanded": isActivated })));
});
const CombinedIcons = ({ size, disabled, isActivated, icon, style = {}, theme = "light", className = "", buttonVariant, }) => {
    var _a;
    const leftIconClasses = cx({
        "mr-2": icon,
    });
    let iconVariant = IconVariantForButtonMap[theme][buttonVariant];
    const iconActivatedVariant = IconVariantActivatedForButtonMap[theme][buttonVariant];
    const iconSize = size;
    return (React.createElement(React.Fragment, null,
        icon &&
            React.cloneElement(icon, {
                variant: isActivated ? iconActivatedVariant : iconVariant,
                disabled,
                size: iconSize || "xx-small",
                style,
                className: cx(leftIconClasses, className, (_a = icon === null || icon === void 0 ? void 0 : icon.props) === null || _a === void 0 ? void 0 : _a.className),
                theme: theme,
            }),
        isActivated ? (React.createElement(CaretUpFilled, { variant: iconActivatedVariant, disabled: disabled, size: iconSize, style: style, className: className, theme: theme })) : (React.createElement(CaretDownFilled, { variant: iconVariant, disabled: disabled, size: iconSize, style: style, className: className, theme: theme }))));
};
const IconDisclosureSelector = forwardRef((props, ref) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const variantV2 = isV2CompatibleVariant(rest === null || rest === void 0 ? void 0 : rest.variant);
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return (React.createElement(IconDisclosureV2, Object.assign({}, propsWithoutLegacy, { variant: variantV2, ref: ref })));
    }
    return React.createElement(IconDisclosure, Object.assign({}, propsWithoutLegacy, { ref: ref }, legacyProps));
});
IconDisclosureSelector.displayName = "IconDisclosure";
export { IconDisclosureSelector as IconDisclosure };
IconDisclosure.displayName = "IconDisclosure";
//# sourceMappingURL=IconDisclosure.js.map
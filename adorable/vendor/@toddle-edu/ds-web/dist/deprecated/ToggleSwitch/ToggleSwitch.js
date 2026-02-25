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
import React, { useState } from "react";
import cx from "classnames";
import { getTestId, noop, splitLegacyProps } from "../../Utils/commonHelpers";
import { ToggleSwitchV2, } from "../../components/ToggleSwitch";
import { useDSContext } from "../../Utils/DSContext";
function ToggleSwitch(_a) {
    var _b;
    var { disabled = false, testId, onChange = noop, size = "x-small", "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy } = _a, rest = __rest(_a, ["disabled", "testId", "onChange", "size", "aria-label", "aria-labelledby"]);
    const [isToggleSwitchChecked, setIsToggleSwitchChecked] = useState(rest.defaultChecked || ((_b = rest.checked) !== null && _b !== void 0 ? _b : false));
    const labelClasses = cx("inline-block relative", size === "x-small" ? "w-12 h-6" : "w-8 h-4");
    const inputClasses = cx("toggle-switch opacity-0", size === "x-small" ? "w-12 h-6" : "w-8 h-4");
    const spanClasses = cx("toggle-switch-slider absolute inset-0 border-1 border-borderDefault rounded-4", disabled ? "cursor-not-allowed" : "cursor-pointer hover:border-borderHover", size);
    return (React.createElement("label", { "data-ds-version": "1.0", className: labelClasses, "data-test-id": getTestId({ testId, appendText: "toggle-switch" }), "data-checked": isToggleSwitchChecked },
        React.createElement("input", Object.assign({}, rest, { className: inputClasses, type: "checkbox", disabled: disabled, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-checked": isToggleSwitchChecked, role: "switch", onChange: (e) => {
                onChange(e);
                setIsToggleSwitchChecked(e.target.checked);
            } })),
        React.createElement("span", { className: spanClasses })));
}
const ToggleSwitcherSelector = (props) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return React.createElement(ToggleSwitchV2, Object.assign({}, propsWithoutLegacy));
    }
    return React.createElement(ToggleSwitch, Object.assign({}, propsWithoutLegacy, legacyProps));
};
export { ToggleSwitcherSelector as ToggleSwitch };
//# sourceMappingURL=ToggleSwitch.js.map
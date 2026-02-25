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
import React, { useMemo, useState } from "react";
import cx from "classnames";
import { noop, getTestId, splitLegacyProps } from "../../Utils/commonHelpers";
import { useDSContext } from "../../Utils/DSContext";
import { RadioButtonV2, } from "../../components/RadioButton";
import { uniqueId } from "lodash";
const radioInputSizeMap = {
    "x-small": "h-5 w-5",
    "xx-small": "h-4 w-4",
    "xxx-small": "h-3 w-3",
};
function RadioButton(_a) {
    var _b;
    var { disabled = false, children, testId, onChange = noop, shouldStopPropagation = false, size = "x-small", "aria-labelledby": ariaLabelledBy } = _a, rest = __rest(_a, ["disabled", "children", "testId", "onChange", "shouldStopPropagation", "size", "aria-labelledby"]);
    const [isRadioButtonChecked, setIsRadioButtonChecked] = useState(rest.defaultChecked || ((_b = rest.checked) !== null && _b !== void 0 ? _b : false));
    const radioButtonSizeMap = {
        "x-small": cx("radio-x-small h-6 text-body-1", children ? "pl-8" : "w-6"),
        "xx-small": cx("radio-xx-small h-5 text-body-2", children ? "pl-6.5" : "w-5"),
        "xxx-small": cx("radio-xxx-small h-4 text-body-3", children ? "pl-5" : "w-4"),
    };
    const labelClasses = cx("radio-button-container relative flex items-center focus-visible:outline-none", disabled ? "cursor-not-allowed" : "cursor-pointer");
    const inputClasses = cx("radio-button-input opacity-0 absolute ml-0.5", radioInputSizeMap[size]);
    const spanClasses = cx("flex items-center radio-button relative", disabled ? "text-textDisabled" : "text-textSubtle hover:text-textDefault", radioButtonSizeMap[size]);
    const id = useMemo(() => uniqueId("radiobutton_"), []);
    return (React.createElement("label", { "data-ds-version": "1.0", className: labelClasses, "data-test-id": getTestId({
            testId,
            appendText: "radio-button",
        }), "data-checked": isRadioButtonChecked ? "true" : "false", onClick: (e) => {
            if (shouldStopPropagation)
                e.stopPropagation();
        } },
        React.createElement("input", Object.assign({}, rest, { disabled: disabled, className: inputClasses, type: "radio", onChange: (e) => {
                if (shouldStopPropagation)
                    e.stopPropagation();
                onChange(e);
                setIsRadioButtonChecked(e.target.checked);
            }, "aria-labelledby": ariaLabelledBy !== null && ariaLabelledBy !== void 0 ? ariaLabelledBy : id })),
        React.createElement("span", { id: id, "aria-hidden": true, className: spanClasses }, children)));
}
const RadioButtonSelector = (props) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return React.createElement(RadioButtonV2, Object.assign({}, propsWithoutLegacy));
    }
    return React.createElement(RadioButton, Object.assign({}, propsWithoutLegacy, legacyProps));
};
RadioButtonSelector.displayName = "RadioButton";
export { RadioButtonSelector as RadioButton };
//# sourceMappingURL=RadioButton.js.map
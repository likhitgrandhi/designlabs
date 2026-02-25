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
import { noop, getTestId } from "../../Utils/commonHelpers";
import { uniqueId } from "lodash";
const radioInputSizeMap = {
    large: "h-5 w-5",
    medium: "h-4 w-4",
    small: "h-3 w-3",
};
export function RadioButtonV2(_a) {
    var _b;
    var { disabled = false, children, testId, onChange = noop, shouldStopPropagation = false, size = "large", "aria-labelledby": ariaLabelledBy } = _a, rest = __rest(_a, ["disabled", "children", "testId", "onChange", "shouldStopPropagation", "size", "aria-labelledby"]);
    const [isRadioButtonChecked, setIsRadioButtonChecked] = useState(rest.defaultChecked || ((_b = rest.checked) !== null && _b !== void 0 ? _b : false));
    const getSizeMap = (padding, height, width) => `${height} ${children ? padding : width}`;
    const radioButtonSizeClassMap = {
        large: cx("radio-large", getSizeMap("pl-8", "min-h-6", "w-6")),
        medium: cx("radio-medium", getSizeMap("pl-6.5", "min-h-5", "w-5")),
        small: cx("radio-small", getSizeMap("pl-5", "min-h-4", "w-4")),
    };
    const labelTypographyMap = {
        large: "text-body-l",
        medium: "text-body",
        small: "text-body-s",
    };
    const labelClasses = cx(labelTypographyMap[size], "radio-button-container relative inline-flex align-middle focus-visible:outline-none", disabled ? "cursor-not-allowed" : "cursor-pointer");
    const inputClasses = cx("radio-button-input-v2 opacity-0 absolute ml-0.5", radioInputSizeMap[size]);
    const spanClasses = cx("items-center radio-button-v2 relative", disabled ? "text-primary opacity-40" : "text-primary", radioButtonSizeClassMap[size]);
    const id = useMemo(() => uniqueId("radiobutton_"), []);
    return (React.createElement("label", { "data-ds-version": "2.0", className: labelClasses, "data-test-id": getTestId({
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
//# sourceMappingURL=RadioButton.js.map
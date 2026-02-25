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
import React, { useEffect, useState } from "react";
import cx from "classnames";
import { getTestId, noop } from "../../Utils/commonHelpers";
export function ToggleSwitchV2(_a) {
    var _b;
    var { disabled = false, testId, onChange = noop, shouldStopPropagation = false, size = "large", "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy } = _a, rest = __rest(_a, ["disabled", "testId", "onChange", "shouldStopPropagation", "size", "aria-label", "aria-labelledby"]);
    const [isToggleSwitchChecked, setIsToggleSwitchChecked] = useState(rest.defaultChecked || ((_b = rest.checked) !== null && _b !== void 0 ? _b : false));
    useEffect(() => {
        setIsToggleSwitchChecked(!!rest.checked);
    }, [rest.checked]);
    const labelClasses = cx("inline-block relative", size === "large" ? "w-10 h-6" : "w-8 h-5");
    const inputClasses = cx("toggle-switchV2 opacity-0", size === "large" ? "w-10 h-6" : "w-8 h-5");
    const spanClasses = cx("toggle-switch-sliderV2 absolute inset-0 border-1 border-secondary rounded-4", disabled ? "cursor-not-allowed" : "cursor-pointer hover:border-hover", size);
    /*
      "current implementation uses Base64 URL to incorporate icons ,
      when the TickSmallOutlined icon is updated, uncomment its usage below and this code block
    */
    // const translateXPosition =
    //   size === "large"
    //     ? " duration-400 translate-x-4"
    //     : " duration-400 translate-x-3.5";
    // const iconContainerClasses = cx(
    //   "absolute top-1/2 transform -translate-y-1/2 icon-semantic-info",
    //   size === "large" ? "left-0.5" : "left-0",
    //   isToggleSwitchChecked ? translateXPosition : "translate-x-0 invisible"
    // );
    /*
      In case of request for enter key for toggling toggleSwitch , uncomment below code out and its usage
    */
    // Commenting below code out in order to have only spac
    // const handleKeyDown = (e: React.KeyboardEvent<HTMLLabelElement>) => {
    //   if (e.key === "Enter" && !disabled) {
    //     setIsToggleSwitchChecked(!isToggleSwitchChecked);
    //   }
    // };
    return (React.createElement("label", { "data-ds-version": "2.0", className: labelClasses, "data-test-id": getTestId({ testId, appendText: "toggle-switch" }), "data-checked": isToggleSwitchChecked, 
        //onKeyPress={handleKeyDown}
        /**
         * The reason to keep onClick on label is because onChange of input
         * element is invoked only when the input is changed, not when clicked.
         * thus it could lead to confusion when preventing event propagation.
         * Parent's onClick will be invoked first then input's onChange
         */
        onClick: (e) => {
            if (shouldStopPropagation) {
                e.stopPropagation();
            }
        } },
        React.createElement("input", Object.assign({}, rest, { className: inputClasses, type: "checkbox", disabled: disabled, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-checked": isToggleSwitchChecked, role: "switch", onChange: (e) => {
                onChange(e);
                setIsToggleSwitchChecked(e.target.checked);
            } })),
        React.createElement("span", { className: spanClasses })));
}
//# sourceMappingURL=ToggleSwitch.js.map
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
import { WarningTriangleFilled } from "@toddle-edu/ds-icons";
import { useDSContext } from "../../Utils/DSContext";
import { FormInputErrorV2 } from "../../components/FormInputError";
const FormInputError = forwardRef(({ error, className }, ref) => {
    const errorContainerClasses = cx("text-error50 text-body-3 flex", {
        invisible: !error,
    }, className);
    return (React.createElement("span", { "data-ds-version": "1.0", ref: ref, className: errorContainerClasses },
        React.createElement(WarningTriangleFilled, { variant: "critical", size: "xxx-small", className: "mr-1 flex self-center" }),
        React.createElement("span", { className: "break-words pt-0.5" }, error)));
});
const FormInputErrorSelector = forwardRef((props, ref) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    if (finalDsVersion === "2.0") {
        return React.createElement(FormInputErrorV2, Object.assign({ ref: ref }, rest));
    }
    return React.createElement(FormInputError, Object.assign({ ref: ref }, rest));
});
FormInputErrorSelector.displayName = "FormInputError";
FormInputError.displayName = "FormInputError";
export { FormInputErrorSelector as FormInputError };
//# sourceMappingURL=FormInputError.js.map
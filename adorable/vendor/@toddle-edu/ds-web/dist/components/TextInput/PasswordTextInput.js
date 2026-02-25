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
import React, { forwardRef, useState } from "react";
import { EyeOutlined, EyeHiddenOutlined } from "@toddle-edu/ds-icons";
import { TextInputV2 } from "./TextInput";
export const PasswordTextInputV2 = forwardRef((_a, ref) => {
    var { size = "medium", testId } = _a, rest = __rest(_a, ["size", "testId"]);
    const [passwordVisible, setPasswordVisible] = useState(false);
    const onTrailingIconClick = (e) => {
        e.stopPropagation();
        setPasswordVisible((passwordVisible) => !passwordVisible);
        if (rest.onTrailingIconClick) {
            rest.onTrailingIconClick(e);
        }
    };
    return (React.createElement(TextInputV2, Object.assign({ ref: ref, size: size }, rest, { type: passwordVisible ? "text" : "password", trailingIcon: passwordVisible ? React.createElement(EyeOutlined, null) : React.createElement(EyeHiddenOutlined, null), onTrailingIconClick: onTrailingIconClick, trailingIconAriaLabel: passwordVisible ? "Hide password" : "Show password", testId: testId })));
});
PasswordTextInputV2.displayName = "PasswordTextInput";
//# sourceMappingURL=PasswordTextInput.js.map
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
import { EyeOutlined, EyeHiddenOutlined, } from "@toddle-edu/ds-icons";
import { TextInput } from "./TextInput";
import { PasswordTextInputV2, } from "../../../components/TextInput";
import { useDSContext } from "../../../Utils/DSContext";
const trailingIconSizeMap = {
    medium: "xxx-small",
    large: "xx-small",
    "x-large": "x-small",
};
const PasswordTextInput = forwardRef((_a, ref) => {
    var { size = "medium", testId } = _a, rest = __rest(_a, ["size", "testId"]);
    const [passwordVisible, setPasswordVisible] = useState(false);
    const onTrailingIconClick = (e) => {
        e.stopPropagation();
        setPasswordVisible((passwordVisible) => !passwordVisible);
        if (rest.onTrailingIconClick) {
            rest.onTrailingIconClick(e);
        }
    };
    const trailingIconSize = trailingIconSizeMap[size];
    return (React.createElement(TextInput, Object.assign({ ref: ref, size: size }, rest, { type: passwordVisible ? "text" : "password", trailingIcon: passwordVisible ? (React.createElement(EyeOutlined, { size: trailingIconSize })) : (React.createElement(EyeHiddenOutlined, { size: trailingIconSize })), trailingIconAriaLabel: passwordVisible ? "Hide password" : "Show password", onTrailingIconClick: onTrailingIconClick, testId: testId })));
});
const PasswordTextInputSelector = forwardRef((props, ref) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    if (finalDsVersion === "2.0") {
        return React.createElement(PasswordTextInputV2, Object.assign({}, rest, { ref: ref }));
    }
    return React.createElement(PasswordTextInput, Object.assign({}, rest, { ref: ref }));
});
PasswordTextInput.displayName = "PasswordTextInput";
PasswordTextInputSelector.displayName = "PasswordTextInput";
export { PasswordTextInputSelector as PasswordTextInput };
//# sourceMappingURL=PasswordTextInput.js.map
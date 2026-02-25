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
import React, { useMemo } from "react";
import cx from "classnames";
import TextAreaAutosize from "react-textarea-autosize";
import { getTestId, splitLegacyProps } from "../../Utils/commonHelpers";
import { TextAreaInputV2, } from "../../components/TextAreaInput";
import { useDSContext } from "../../Utils/DSContext";
import _ from "lodash";
const { forwardRef } = React;
const TextAreaInput = forwardRef((_a, ref) => {
    var { id, maxRows, minRows = 3, value = "", error, disabled, className, label, subText, labelStyles, labelSuffix, testId } = _a, rest = __rest(_a, ["id", "maxRows", "minRows", "value", "error", "disabled", "className", "label", "subText", "labelStyles", "labelSuffix", "testId"]);
    const labelClasses = cx("w-full text-label-2 text-textDefault line-height-24 mr-4");
    const subTitleClasses = "text-body-2 text-textSubtle mt-1";
    const textAreaClasses = cx("ds-textarea w-full p-4 border rounded-1.5 resize-none outline-none text-body-1", disabled
        ? "bg-surfaceDisabled cursor-not-allowed placeholder-textDisabled text-textDefault border-borderSubtle"
        : "text-textDefault placeholder-textPlaceholder", {
        "border-borderSubtle hover:border-borderHover focus:border-borderActive": !disabled && !error,
        "bg-surfaceDisabled cursor-not-allowed": disabled,
        "border-borderCritical hover:border-borderCritical focus-within:border-borderCritical": error && !disabled,
    }, className);
    const textAreaId = useMemo(() => id !== null && id !== void 0 ? id : _.uniqueId("textarea-"), [id]);
    return (React.createElement("div", { "data-ds-version": "1.0", className: "flex flex-col" },
        label && label.length && (React.createElement("div", { className: "flex justify-between mb-2" },
            React.createElement("label", { htmlFor: textAreaId, className: labelClasses, style: labelStyles },
                React.createElement("span", null, label),
                subText && subText.length && (React.createElement("div", { className: subTitleClasses }, subText))),
            labelSuffix)),
        React.createElement(TextAreaAutosize, Object.assign({}, rest, { "aria-invalid": !!error, ref: ref, id: textAreaId, value: value, dir: "auto", className: textAreaClasses, disabled: disabled, maxRows: maxRows, minRows: minRows, "data-test-id": getTestId({
                testId: testId,
                appendText: "textarea",
            }) }))));
});
const TextAreaSelector = forwardRef((props, ref) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return (React.createElement(TextAreaInputV2, Object.assign({ ref: ref }, propsWithoutLegacy)));
    }
    return (React.createElement(TextAreaInput, Object.assign({ ref: ref }, propsWithoutLegacy, legacyProps)));
});
TextAreaSelector.displayName = "TextAreaInput";
export { TextAreaSelector as TextAreaInput };
TextAreaInput.displayName = "TextAreaInput";
//# sourceMappingURL=TextAreaInput.js.map
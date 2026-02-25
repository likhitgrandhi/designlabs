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
import React, { forwardRef, useMemo } from "react";
import cx from "classnames";
import TextAreaAutosize from "react-textarea-autosize";
import { ConditionalWrapper, getTestId } from "../../Utils/commonHelpers";
import { Label } from "../Label";
import { WarningTriangleFilled } from "@toddle-edu/ds-icons";
import _ from "lodash";
export const TextAreaInputV2 = forwardRef((_a, ref) => {
    var { id, maxRows, minRows = 3, value = "", error = "", disabled, className, label = "", subText, labelSuffix, testId } = _a, rest = __rest(_a, ["id", "maxRows", "minRows", "value", "error", "disabled", "className", "label", "subText", "labelSuffix", "testId"]);
    const textAreaClasses = cx("ds-textarea-v2 w-full border rounded-2 resize-none outline-none text-body text-primary p-3", {
        "bg-surface-primary-enabled border-secondary hover:border-hover focus:border-active": !disabled && !error,
        "bg-surface-primary-disabled border-secondary cursor-not-allowed": disabled,
        "border-interactive-semantic-error bg-surface-primary-enabled pr-10 focus-within:border-semantic-error": error && !disabled,
    }, className);
    const textAreaId = useMemo(() => id !== null && id !== void 0 ? id : _.uniqueId("textarea-"), [id]);
    return (React.createElement("div", { "data-ds-version": "2.0", className: cx("flex flex-col gap-2", { relative: label.length === 0 }) },
        label.length > 0 && (React.createElement(Label, { label: label, subText: subText, suffix: labelSuffix, htmlFor: textAreaId })),
        React.createElement(ConditionalWrapper, { condition: label.length > 0 && error.length > 0, wrapper: (children) => (React.createElement("div", { className: "relative" }, children)) },
            React.createElement(TextAreaAutosize, Object.assign({}, rest, { "aria-invalid": !!error, id: textAreaId, ref: ref, value: value, dir: "auto", className: textAreaClasses, disabled: disabled, maxRows: maxRows, minRows: minRows, "data-test-id": getTestId({
                    testId: testId,
                    appendText: "textarea",
                }) })),
            error.length > 0 && !disabled && (React.createElement(WarningTriangleFilled, { variant: "critical", className: "absolute right-3 top-3" })))));
});
TextAreaInputV2.displayName = "TextAreaInput";
//# sourceMappingURL=TextAreaInput.js.map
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
import React, { forwardRef, useEffect, useRef, useState } from "react";
import { Badge } from "../../deprecated/Badge";
import { Tooltip } from "../../deprecated/Tooltip";
import cx from "classnames";
import { ButtonDisclosureV2 } from "./ButtonDisclosure";
const ButtonToBadgeSizeMap = {
    "x-small": "xxx-small",
    small: "xxx-small",
    medium: "xx-small",
    large: "x-small",
};
export const FilterLabelButtonV2 = forwardRef((props, ref) => {
    const { label, labelValue = "", testId, shouldStopPropagation = false, icon, labelStyle, size = "medium" } = props, rest = __rest(props, ["label", "labelValue", "testId", "shouldStopPropagation", "icon", "labelStyle", "size"]);
    const isMulti = typeof labelValue !== "string";
    const getLabelForMulti = () => {
        // when at least 1 option checked, but not all options checked
        return (React.createElement(Badge, { dsVersion: "2.0", size: ButtonToBadgeSizeMap[size], value: labelValue.length, variant: "dark", type: "numeric" }));
    };
    const labelValueRef = useRef(null);
    const [showTooltipOnLabelValue, setShowTooltipOnLabelValue] = useState(false);
    useEffect(() => {
        if (labelValueRef === null || labelValueRef === void 0 ? void 0 : labelValueRef.current) {
            const labelValueElement = labelValueRef === null || labelValueRef === void 0 ? void 0 : labelValueRef.current;
            if (labelValueElement.scrollWidth > (labelValueElement === null || labelValueElement === void 0 ? void 0 : labelValueElement.offsetWidth)) {
                setShowTooltipOnLabelValue(true);
            }
            else {
                setShowTooltipOnLabelValue(false);
            }
        }
    }, [labelValue]);
    const labelStyleMap = {
        "x-small": "text-body-xs",
        small: "text-body-s",
        medium: "text-body",
        large: "text-body-l",
    };
    const labelValueStyleMap = {
        "x-small": "text-label-xs",
        small: "text-label-s",
        medium: "text-label",
        large: "text-label-l",
    };
    const labelMargin = size === "large" ? "mr-2" : "mr-1";
    const getAriaLabel = () => {
        if (!isMulti)
            return;
        return `${label}: ${labelValue.length} selected`;
    };
    return (React.createElement(ButtonDisclosureV2, Object.assign({ ref: ref, testId: testId, shouldStopPropagation: shouldStopPropagation, icon: icon, size: size, "aria-label": getAriaLabel() }, rest, { variant: "neutral" }),
        label && (React.createElement("span", { className: cx("flex-shrink-0", labelStyleMap[size]) }, label)),
        label && labelValue && (React.createElement("span", { className: cx(labelStyleMap[size], labelMargin) }, ":")),
        isMulti ? (getLabelForMulti()) : (React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, tooltip: labelValue, visible: showTooltipOnLabelValue },
            React.createElement("span", { style: labelStyle, dir: "auto", className: cx("truncate", labelValueStyleMap[size]), ref: labelValueRef }, labelValue)))));
});
FilterLabelButtonV2.displayName = "FilterLabelButtonV2";
//# sourceMappingURL=FilterLabelButton.js.map
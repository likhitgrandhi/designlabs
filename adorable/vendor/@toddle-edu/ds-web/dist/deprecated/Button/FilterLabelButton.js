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
import React, { forwardRef, useEffect, useRef } from "react";
import { ButtonDisclosure } from "./ButtonDisclosure";
import { Badge } from "../Badge";
import { splitLegacyProps } from "../../Utils/commonHelpers";
import { Tooltip } from "../Tooltip";
import { useDSContext } from "../../Utils/DSContext";
import { FilterLabelButtonV2, } from "../../components/Button";
const FilterLabelButton = forwardRef((props, ref) => {
    const { label, labelValue = "", testId, shouldStopPropagation = false, icon, theme = "light", labelStyle } = props, rest = __rest(props, ["label", "labelValue", "testId", "shouldStopPropagation", "icon", "theme", "labelStyle"]);
    const isMulti = typeof labelValue !== "string";
    const getLabelForMulti = () => {
        // when at least 1 option checked, but not all options checked
        return (React.createElement(Badge, { value: labelValue.length, variant: "filter", type: "numeric" }));
    };
    const labelValueRef = useRef(null);
    const [showTooltipOnLabelValue, setShowTooltipOnLabelValue] = React.useState(false);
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
    const getAriaLabel = () => {
        if (!isMulti)
            return;
        return `${label}: ${labelValue.length} selected`;
    };
    return (React.createElement(ButtonDisclosure, Object.assign({ ref: ref, testId: testId, shouldStopPropagation: shouldStopPropagation, icon: icon, theme: theme, "aria-label": getAriaLabel() }, rest),
        label && (React.createElement("span", { className: "text-body-1 mr-2 flex-shrink-0" },
            label,
            ":")),
        isMulti ? (getLabelForMulti()) : (React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, tooltip: labelValue, visible: showTooltipOnLabelValue },
            React.createElement("span", { style: labelStyle, className: "text-label-2 truncate", ref: labelValueRef, dir: "auto" }, labelValue)))));
});
const FilterLabelButtonSelector = forwardRef((props, ref) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return (React.createElement(FilterLabelButtonV2, Object.assign({}, propsWithoutLegacy, { dsVersion: "2.0", ref: ref })));
    }
    return (React.createElement(FilterLabelButton, Object.assign({}, propsWithoutLegacy, { ref: ref }, legacyProps)));
});
FilterLabelButtonSelector.displayName = "FilterLabelButton";
export { FilterLabelButtonSelector as FilterLabelButton };
FilterLabelButton.displayName = "FilterLabelButton";
//# sourceMappingURL=FilterLabelButton.js.map
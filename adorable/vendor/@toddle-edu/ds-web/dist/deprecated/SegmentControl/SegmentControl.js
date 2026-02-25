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
import React, { useRef, useEffect, useState } from "react";
import cx from "classnames";
import { noop, getTestId, splitLegacyProps } from "../../Utils/commonHelpers";
import SegmentOption from "./SegmentOption";
import { SegmentControlV2, } from "../../components/SegmentControl";
import { useDSContext } from "../../Utils/DSContext";
const SegmentControlStyleMap = {
    "x-large": "rounded-3",
    large: "rounded-2.5",
    medium: "rounded-1.5",
};
const SegmentControlPillStyleMap = {
    "x-large": "rounded-2",
    large: "rounded-1.5",
    medium: "rounded-1",
};
const SegmentControlTextOptionStyleMap = {
    "x-large": "min-w-36 option-x-large h-12 px-6 py-3",
    large: "min-w-30 option-large h-10 px-6 py-2.5",
    medium: "min-w-30 option-medium h-8 px-4 py-2",
};
const SegmentControlIconOptionStyleMap = {
    large: "option-large",
    medium: "option-medium",
};
const SegmentControlLabelStyleMap = {
    "x-large": "text-label-2",
    large: "text-label-3",
    medium: "text-label-4",
};
const SegmentControlInfoIconStyleMap = {
    "x-large": "x-small",
    large: "xx-small",
    medium: "xxx-small",
};
const OptionIconButtonStyleMap = {
    "x-large": { margin: "10px 16px" },
    large: { margin: "10px 16px" },
    medium: { margin: "8px 16px" },
};
const SegmentControl = (props) => {
    var _a;
    const { options = [], value, onChange = noop, name = "segment-control", size = "large", variant = "text", testId, width, theme = "light", type = "fixed", "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, } = props;
    const segmentSelectorRef = useRef({});
    const pillRef = useRef(null);
    const selectedTabValue = value !== null && value !== void 0 ? value : (_a = options[0]) === null || _a === void 0 ? void 0 : _a.value;
    const [pillTranslateXValue, setPillTranslateXValue] = useState(0);
    const [transition, setTransition] = useState(false);
    const selectedIndex = options.findIndex((tab) => tab.value === value);
    const selectedTabIndex = selectedIndex > -1 ? selectedIndex : 0;
    function setPillPosition() {
        var _a, _b, _c, _d, _e;
        if (type === "flexible") {
            if (pillRef.current) {
                //getting the width of the selected tab and setting it as the width of the pill
                const selectedTabWidth = (_b = segmentSelectorRef.current[(_a = options[selectedTabIndex]) === null || _a === void 0 ? void 0 : _a.value]) === null || _b === void 0 ? void 0 : _b.getBoundingClientRect().width.toFixed(2);
                pillRef.current.style.width = `${selectedTabWidth}px`;
                //calculating to how much distance the pill needs to be moved in order to be at the correct position
                let updatedPillXValue = 0;
                for (let i = selectedIndex - 1; i >= 0; i--) {
                    const tabInputWidth = (_d = segmentSelectorRef.current[(_c = options[i]) === null || _c === void 0 ? void 0 : _c.value]) === null || _d === void 0 ? void 0 : _d.getBoundingClientRect().width.toFixed(2);
                    updatedPillXValue += +tabInputWidth + 9;
                }
                setPillTranslateXValue(updatedPillXValue);
            }
        }
        else {
            const tabInputElement = segmentSelectorRef.current[(_e = options[0]) === null || _e === void 0 ? void 0 : _e.value];
            const tabInputWidth = +(tabInputElement === null || tabInputElement === void 0 ? void 0 : tabInputElement.getBoundingClientRect().width.toFixed(2));
            setPillTranslateXValue((tabInputWidth + 9) * selectedTabIndex);
        }
    }
    useEffect(() => {
        if (options.length > 0) {
            setPillPosition();
            window.addEventListener("resize", setPillPosition);
            return () => window.removeEventListener("resize", setPillPosition);
        }
    }, [value, options, width]);
    const segmentControlClasses = cx("w-full segmented-control", {
        "segmented-control-flexible": type === "flexible",
    }, SegmentControlStyleMap[size], theme === "dark"
        ? "bg-surfaceDark border-borderOnSubtle segment-control-dark"
        : "bg-white border-borderDefault segment-control-light");
    const segmentControlSelectionClasses = cx("selection cursor-pointer", { transition: transition }, SegmentControlPillStyleMap[size], theme === "dark" ? "bg-surfaceSubtle" : "bg-surfaceDark");
    const segmentControlLabelClasses = cx("max-h-10 truncate relative z-10", SegmentControlLabelStyleMap[size]);
    const transformSelection = `translateX(${pillTranslateXValue}px)`;
    return (React.createElement("div", { "data-ds-version": "1.0", className: "flex", style: {
            width: type === "flexible" ? "fit-content" : width,
        } },
        React.createElement("div", { className: segmentControlClasses, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby },
            React.createElement("span", { ref: pillRef, style: {
                    transform: transformSelection,
                }, className: segmentControlSelectionClasses }),
            options.map((tab, index) => {
                const optionClasses = cx("option relative flex justify-center items-center group/segment", SegmentControlPillStyleMap[size], {
                    "selected-option": index === selectedTabIndex,
                }, variant === "text"
                    ? SegmentControlTextOptionStyleMap[size]
                    : SegmentControlIconOptionStyleMap[size]);
                return (React.createElement(SegmentOption, { key: tab.value, index: index, name: name, selectedTabIndex: selectedTabIndex, selectedTabValue: selectedTabValue, size: size, tab: tab, testId: getTestId({ testId, appendText: "segment-option" }), theme: theme, value: value, onChange: onChange, setPillPosition: setPillPosition, setTransition: setTransition, optionClasses: optionClasses, segmentControlLabelClasses: segmentControlLabelClasses, OptionIconButtonStyleMap: OptionIconButtonStyleMap, SegmentControlInfoIconStyleMap: SegmentControlInfoIconStyleMap, ref: segmentSelectorRef }));
            }))));
};
const SegmentControlSelector = (props) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return (React.createElement(SegmentControlV2, Object.assign({}, propsWithoutLegacy)));
    }
    return (React.createElement(SegmentControl, Object.assign({}, propsWithoutLegacy, legacyProps)));
};
export { SegmentControlSelector as SegmentControl };
//# sourceMappingURL=SegmentControl.js.map
import React, { useRef, useEffect, useState } from "react";
import cx from "classnames";
import { noop, getTestId } from "../../Utils/commonHelpers";
import SegmentOptionV2 from "./SegmentOption";
const SegmentControlStyleMap = {
    large: "rounded-2",
    medium: "rounded-1.5",
};
const SegmentControlPillStyleMap = {
    large: "rounded-1.5",
    medium: "rounded-1",
};
const SegmentControlTextOptionStyleMap = {
    large: "min-w-30 option-large py-2 px-4",
    medium: "min-w-30 option-medium py-1.5 px-3",
};
const SegmentControlIconOptionStyleMap = {
    large: "option-large",
    medium: "icon-option-medium",
};
const SegmentControlLabelStyleMap = {
    large: "text-label",
    medium: "text-label-s",
};
const SegmentControlInfoIconStyleMap = {
    large: "xx-small",
    medium: "xxx-small",
};
const OptionIconButtonStyleMap = {
    large: { margin: "8px 16px" },
    medium: { margin: "6px 12px" },
};
export const SegmentControlV2 = (props) => {
    var _a;
    const { options = [], value, onChange = noop, name = "segment-control", size = "medium", variant = "text", testId, width, theme = "light", type = "fixed", "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, } = props;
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
    const segmentControlClasses = cx("w-full p-0.75 segmented-control border-primary", {
        "segmented-control-flexible": type === "flexible",
    }, SegmentControlStyleMap[size], "segment-control-v2", theme === "dark" ? "dark" : "light");
    const segmentControlSelectionClasses = cx("selection cursor-pointer bg-interactive-neutral text-reverse", { transition: transition }, SegmentControlPillStyleMap[size]);
    const transformSelection = `translateX(${pillTranslateXValue}px)`;
    return (React.createElement("div", { "data-ds-version": "2.0", className: "flex", style: {
            width: type === "flexible" ? "fit-content" : width,
        } },
        React.createElement("div", { "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, className: segmentControlClasses },
            React.createElement("span", { ref: pillRef, style: {
                    transform: transformSelection,
                }, className: segmentControlSelectionClasses }),
            options.map((tab, index) => {
                const optionClasses = cx("option relative flex justify-center items-center group/segment hover:bg-surface-primary-hover", SegmentControlPillStyleMap[size], variant === "text"
                    ? SegmentControlTextOptionStyleMap[size]
                    : SegmentControlIconOptionStyleMap[size]);
                const segmentControlLabelClasses = cx("max-h-10 truncate relative z-10", SegmentControlLabelStyleMap[size]);
                return (React.createElement(SegmentOptionV2, { key: tab.value, index: index, name: name, selectedTabIndex: selectedTabIndex, selectedTabValue: selectedTabValue, size: size, tab: tab, testId: getTestId({ testId, appendText: "segment-option" }), theme: theme, value: value, onChange: onChange, setPillPosition: setPillPosition, setTransition: setTransition, optionClasses: optionClasses, segmentControlLabelClasses: segmentControlLabelClasses, OptionIconButtonStyleMap: OptionIconButtonStyleMap, SegmentControlInfoIconStyleMap: SegmentControlInfoIconStyleMap, ref: segmentSelectorRef }));
            }))));
};
//# sourceMappingURL=SegmentControl.js.map
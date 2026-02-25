import React, { forwardRef, useEffect, useRef, useState } from "react";
import { getTestId } from "../../Utils/commonHelpers";
import cx from "classnames";
import { InformationOutlined } from "@toddle-edu/ds-icons";
import { Tooltip } from "../../deprecated/Tooltip";
import _ from "lodash";
const LabelWrapper = "label";
const SegmentOptionV2 = forwardRef((props, forwardedRef) => {
    const { index, name, selectedTabIndex, selectedTabValue, size, tab, testId, theme, value, onChange, setPillPosition, setTransition, optionClasses, segmentControlLabelClasses, OptionIconButtonStyleMap, SegmentControlInfoIconStyleMap, } = props;
    const labelRef = useRef(null);
    const [overflowTooltip, setOverflowTooltip] = useState("");
    function checkOverflow() {
        setOverflowTooltip(() => {
            var _a, _b;
            if (((_a = labelRef.current) === null || _a === void 0 ? void 0 : _a.scrollWidth) > ((_b = labelRef.current) === null || _b === void 0 ? void 0 : _b.clientWidth)) {
                return !!tab.icon ? tab.tooltip : tab.label;
            }
            return "";
        });
    }
    useEffect(() => {
        //This condition checks if the browser supports Resize observer API if not Event listener is used.
        if ("ResizeObserver" in window) {
            //ResizeObserver only fires at element width change
            const resizeObserver = new ResizeObserver(() => {
                checkOverflow();
            });
            if (labelRef.current) {
                resizeObserver.observe(labelRef.current);
            }
            return () => {
                resizeObserver.disconnect();
            };
        }
        else {
            checkOverflow();
            window.addEventListener("resize", checkOverflow);
            return () => {
                window.removeEventListener("resize", checkOverflow);
            };
        }
    }, []);
    /**
     * Generates an accessible aria-label for the segment option.
     * Includes label, tooltip (if present and no icon), and count.
     */
    const getAriaLabel = () => {
        const { label, tooltip, icon, count } = tab;
        const countText = _.isUndefined(count) ? "" : ` (${count})`;
        const tooltipText = tooltip && !icon ? `: ${tooltip}` : "";
        return `${label}${countText}${tooltipText}`;
    };
    /**
     * Determines the checked state props for the radio input.
     * Uses `checked` when value prop exists, otherwise uses `defaultChecked` for initial state.
     */
    const getCheckedProps = () => {
        if (_.isUndefined(value))
            return { defaultChecked: tab.value === selectedTabValue };
        return { checked: index === selectedTabIndex };
    };
    return (React.createElement("div", { key: tab.value, className: optionClasses, "data-checked": index === selectedTabIndex ? "true" : "false" },
        React.createElement(Tooltip, { tooltip: tab.icon ? tab.label : overflowTooltip, theme: theme === "dark" ? "light" : "dark", visible: !!overflowTooltip || !!tab.icon },
            React.createElement("div", { className: "flex truncate" },
                React.createElement("input", Object.assign({ id: tab.value, name: name, role: "button", "aria-pressed": index === selectedTabIndex, "aria-label": getAriaLabel(), type: "radio", onChange: () => {
                        onChange(tab.value);
                        setPillPosition();
                        setTransition(true);
                    }, ref: (ref) => (forwardedRef.current[tab.value] = ref) }, getCheckedProps())),
                tab.icon ? (React.cloneElement(tab.icon, {
                    size: size === "medium" ? "xxx-small" : "xx-small",
                    className: cx("relative z-50 cursor-pointer"),
                    style: OptionIconButtonStyleMap[size],
                    onClick: () => forwardedRef.current[tab.value].click(),
                    theme: theme,
                    "data-test-id": getTestId({
                        testId,
                        appendText: tab.value,
                    }),
                })) : (React.createElement(LabelWrapper, { htmlFor: tab.value, "data-test-id": getTestId({
                        testId,
                        appendText: tab.value,
                    }), "data-index": index, className: segmentControlLabelClasses, ref: labelRef, "aria-hidden": true, dir: "auto" },
                    React.createElement("span", { "aria-hidden": true }, tab.label),
                    tab.count !== undefined && (React.createElement("span", { className: "font-medium", "aria-hidden": true },
                        " ",
                        "(",
                        tab.count,
                        ")")))))),
        !!tab.tooltip && !tab.icon ? (React.createElement(Tooltip, { tooltip: tab.tooltip, visible: true, theme: theme === "dark" ? "light" : "dark" },
            React.createElement(InformationOutlined, { className: cx("z-10 flex-shrink-0 ml-2"), size: SegmentControlInfoIconStyleMap[size] }))) : null));
});
SegmentOptionV2.displayName = "SegmentOption";
export default SegmentOptionV2;
//# sourceMappingURL=SegmentOption.js.map
import React, { forwardRef, useEffect, useRef, useState } from "react";
import { getTestId } from "../../Utils/commonHelpers";
import cx from "classnames";
import { InformationOutlined } from "@toddle-edu/ds-icons";
import { Tooltip } from "../Tooltip";
import _ from "lodash";
const LabelWrapper = "label";
const SegmentOption = forwardRef((props, forwardedRef) => {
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
    return (React.createElement("div", { key: tab.value, className: optionClasses, "data-checked": index === selectedTabIndex ? "true" : "false" },
        React.createElement(Tooltip, { tooltip: tab.icon ? tab.label : overflowTooltip, theme: theme === "dark" ? "light" : "dark", visible: !!overflowTooltip || !!tab.icon },
            React.createElement("div", { className: "flex truncate" },
                React.createElement("input", { id: tab.value, role: "button", "aria-pressed": index === selectedTabIndex, "aria-label": getAriaLabel(), name: name, checked: value ? tab.value === value : undefined, type: "radio", onChange: () => {
                        onChange(tab.value);
                        setPillPosition();
                        setTransition(true);
                    }, ref: (ref) => (forwardedRef.current[tab.value] = ref), defaultChecked: !value ? tab.value === selectedTabValue : undefined }),
                tab.icon ? (React.cloneElement(tab.icon, {
                    size: size === "medium" ? "xxx-small" : "xx-small",
                    className: cx("relative z-50 cursor-pointer", theme === "dark"
                        ? "group-hover/segment:text-iconOnHover"
                        : "group-hover/segment:text-iconHover"),
                    style: OptionIconButtonStyleMap[size],
                    onClick: () => forwardedRef.current[tab.value].click(),
                    variant: theme === "dark" ? "dark-subtle" : "subtle",
                    theme: theme,
                    "data-test-id": getTestId({
                        testId,
                        appendText: tab.value,
                    }),
                })) : (React.createElement(LabelWrapper, { htmlFor: tab.value, "data-test-id": getTestId({
                        testId,
                        appendText: tab.value,
                    }), "data-index": index, className: segmentControlLabelClasses, ref: labelRef, dir: "auto", "aria-hidden": true },
                    React.createElement("span", { "aria-hidden": true }, tab.label),
                    tab.count !== undefined && (React.createElement("span", { className: "font-medium", "aria-hidden": true },
                        " ",
                        "(",
                        tab.count,
                        ")")))))),
        !!tab.tooltip && !tab.icon ? (React.createElement(Tooltip, { tooltip: tab.tooltip, visible: true, theme: theme === "dark" ? "light" : "dark" },
            React.createElement(InformationOutlined, { className: cx("z-10 flex-shrink-0 ml-2", theme === "dark"
                    ? "group-hover/segment:text-iconOnHover"
                    : "group-hover/segment:text-iconHover"), size: SegmentControlInfoIconStyleMap[size], variant: theme === "dark" ? "dark-subtle" : "subtle" }))) : null));
});
SegmentOption.displayName = "SegmentOption";
export default SegmentOption;
//# sourceMappingURL=SegmentOption.js.map
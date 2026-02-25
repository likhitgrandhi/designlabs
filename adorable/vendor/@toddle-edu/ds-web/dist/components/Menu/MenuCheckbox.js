import React from "react";
import cx from "classnames";
const checkboxStyles = {
    height: "17.5px",
    width: "17.5px",
    margin: "1.25px",
};
const iconTransitionStyles = {
    transition: "transform 0.1s cubic-bezier(0.175, 0.885, 0.32, 1.4) 0.1s, opacity 0.2s ease 0.1s",
};
export const MenuCheckbox = ({ disabled = false, isIndeterminate = false, isChecked = false, checkboxClassName, style = {}, }) => {
    const checkboxBoxClasses = cx("shrink-0 border-1 rounded-1 flex items-center justify-center", disabled ? "opacity-40" : "group-hover/checkbox:border-bold-primary", isChecked || isIndeterminate
        ? "border-none bg-interactive-secondary border-interactive-secondary"
        : "bg-surface-primary-enabled", checkboxClassName);
    const tickColorToken = "var(--icon-reverse)";
    const combinedCheckboxStyles = Object.assign(Object.assign({}, checkboxStyles), { style });
    return (React.createElement("div", { className: checkboxBoxClasses, style: combinedCheckboxStyles },
        isChecked && !isIndeterminate && (React.createElement("svg", { "aria-hidden": true, className: "align-top shrink-0", height: 20, width: 20, fill: tickColorToken, viewBox: "0 0 22 22", xmlns: "http://www.w3.org/2000/svg", style: iconTransitionStyles },
            React.createElement("path", { id: "Vector (Stroke)", fillRule: "evenodd", clipRule: "evenodd", d: "M16.9461 7.02269C17.3305 7.40711 17.3305 8.03039 16.9461 8.41481L10.3836 14.9773C9.99914 15.3617 9.37586 15.3617 8.99144 14.9773L5.71019 11.6961C5.32577 11.3116 5.32577 10.6884 5.71019 10.3039C6.09461 9.91952 6.71789 9.91952 7.10231 10.3039L9.6875 12.8891L15.5539 7.02269C15.9384 6.63827 16.5616 6.63827 16.9461 7.02269Z" }))),
        isIndeterminate && (
        // Safari requires explicit height/width and shrink-0 to correctly size SVGs within flex containers.
        // Without these, Safari calculates SVG dimensions differently than Chrome, causing misalignment
        React.createElement("svg", { "aria-hidden": true, className: "align-top shrink-0", height: 20, width: 20, fill: tickColorToken, viewBox: "0 0 22 22", xmlns: "http://www.w3.org/2000/svg", style: iconTransitionStyles },
            React.createElement("path", { id: "Vector 829 (Stroke)", fillRule: "evenodd", clipRule: "evenodd", d: "M5.09375 11C5.09375 10.4563 5.43866 10.0156 5.86413 10.0156H16.1359C16.5613 10.0156 16.9062 10.4563 16.9062 11C16.9062 11.5437 16.5613 11.9844 16.1359 11.9844H5.86413C5.43866 11.9844 5.09375 11.5437 5.09375 11Z" })))));
};
MenuCheckbox.displayName = "MenuCheckbox";
//# sourceMappingURL=MenuCheckbox.js.map
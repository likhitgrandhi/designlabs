import React, { useEffect, useRef } from "react";
import cx from "classnames";
import { TickSmallOutlined } from "@toddle-edu/ds-icons";
import { MinusSquareOutlined } from "./ColorPicker";
const WHITE_TOKEN = "var(--neutral-white)";
const ColorDrop = (props) => {
    const { isFocused, usedInTrigger, isCompact, theme, color, isSelected, className, handleGridKeyDown, } = props;
    const isWhiteColor = color === WHITE_TOKEN;
    // Calculate tick color based on color token value
    const calculateThemeFromColor = (colorValue) => {
        if (!colorValue)
            return "light";
        // Handle neutral-white specifically (has no numeric value)
        if (isWhiteColor)
            return "light";
        // Extract numeric value from color token (e.g., "var(--color-500)" -> 500)
        const regex = /--[\w-]*-(\d+)\)/;
        const tokenMatch = regex.exec(colorValue);
        if (tokenMatch) {
            const tokenValue = parseInt(tokenMatch[1], 10);
            return tokenValue >= 600 ? "light" : "dark";
        }
        return "light";
    };
    const colorDropClasses = cx("flex items-center justify-center border-1 cursor-pointer rounded-1 hover:border-hover keyboard-focus-ring", isSelected ? "border-selected" : "border-transparent");
    const colorIconClasses = cx("flex justify-center items-center rounded-[2px]", {
        "border-1 border-secondary": isWhiteColor,
    });
    const calculatedTheme = calculateThemeFromColor(color);
    const iconVariantForTheme = calculatedTheme === "light" ? "default" : "on";
    const paddingBasedOnUsedInTrayOrTrigger = (() => {
        if (usedInTrigger) {
            return isCompact ? 0 : 2;
        }
        return 1;
    })();
    const dropRef = useRef(null);
    useEffect(() => {
        var _a;
        if (isFocused) {
            (_a = dropRef.current) === null || _a === void 0 ? void 0 : _a.focus({ preventScroll: true });
        }
    }, [isFocused]);
    const getTabIndex = () => {
        if (isFocused && !usedInTrigger)
            return 0;
        return -1;
    };
    return (React.createElement("div", { className: className ? className : colorDropClasses, style: {
            padding: paddingBasedOnUsedInTrayOrTrigger,
        }, ref: dropRef, tabIndex: getTabIndex(), onKeyDown: handleGridKeyDown }, color ? (React.createElement("div", { className: colorIconClasses, style: {
            backgroundColor: color,
            width: 16,
            height: 16,
        } }, isSelected && (React.createElement(TickSmallOutlined, { theme: theme, variant: iconVariantForTheme, size: "xxx-small" })))) : (React.createElement("div", { className: colorIconClasses },
        React.createElement(MinusSquareOutlined, { theme: theme })))));
};
export default ColorDrop;
//# sourceMappingURL=ColorDrop.js.map
import React, { useEffect, useRef } from "react";
import cx from "classnames";
import { TickSmallOutlined } from "@toddle-edu/ds-icons";
import { MinusSquareOutlined } from "./ColorPicker";
const ColorDrop = (props) => {
    const { isFocused, usedInTrigger, isCompact, theme, color, isSelected, className, handleGridKeyDown, } = props;
    const colorDropClasses = cx("flex items-center justify-center border-1 cursor-pointer rounded-1 hover:border-hover keyboard-focus-ring", isSelected ? "border-selected" : "border-transparent");
    const colorIconClasses = cx("flex justify-center items-center rounded-[2px]");
    const iconVariantForTheme = theme === "light" ? "default" : "on";
    const paddingBasedOnUsedInTrayOrTrigger = usedInTrigger
        ? !isCompact
            ? 2
            : 0
        : 1;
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
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { className: className ? className : colorDropClasses, style: {
                padding: paddingBasedOnUsedInTrayOrTrigger,
            }, ref: dropRef, tabIndex: getTabIndex(), onKeyDown: handleGridKeyDown }, color ? (React.createElement("div", { className: colorIconClasses, style: {
                backgroundColor: color,
                width: 16,
                height: 16,
            } }, isSelected && (React.createElement(TickSmallOutlined, { theme: theme, variant: iconVariantForTheme })))) : (React.createElement("div", { className: colorIconClasses },
            React.createElement(MinusSquareOutlined, { theme: theme }))))));
};
export default ColorDrop;
//# sourceMappingURL=ColorDrop.js.map
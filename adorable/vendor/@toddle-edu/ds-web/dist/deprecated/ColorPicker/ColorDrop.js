import React from "react";
import cx from "classnames";
import { DisableOutlined } from "@toddle-edu/ds-icons";
const ColorDrop = ({ isSelected = false, colorDropSize = 17.5, className, color, noColorSvgSize = "xx-small", shape, }) => {
    const colorDropClasses = cx("flex items-center justify-center cursor-pointer border-1", shape === "square" ? "rounded-1 p-1" : "rounded-full w-6 h-6", isSelected ? "border-blue400" : "border-transparent hover:border-neutral500");
    const noColorIconClass = cx("w-6 h-6 flex items-center justify-center");
    const colorIconClasses = cx(shape === "square" ? "rounded-[2px]" : "rounded-full");
    return (React.createElement(React.Fragment, null, color ? (React.createElement("div", { className: className ? className : colorDropClasses },
        React.createElement("div", { className: colorIconClasses, style: {
                backgroundColor: color,
                width: colorDropSize,
                height: colorDropSize,
            } }))) : (React.createElement("div", { className: className ? className : noColorIconClass },
        React.createElement(DisableOutlined, { size: noColorSvgSize })))));
};
export default ColorDrop;
//# sourceMappingURL=ColorDrop.js.map
import React from "react";
import cx from "classnames";
export const DotLoader = () => {
    const style = {
        gap: "3px",
        marginLeft: "4px",
        marginRight: "8px",
    };
    const dotClasses = cx("rounded-full animate-dot-pulse");
    const dotStyles = {
        height: "5px",
        width: "5px",
        backgroundColor: "var(--loader-color, #05b2c7)",
    };
    return (React.createElement("div", { className: "flex items-center", style: style },
        React.createElement("span", { className: dotClasses, style: Object.assign(Object.assign({}, dotStyles), { animationDelay: "-0.66s" }) }),
        React.createElement("span", { className: dotClasses, style: Object.assign(Object.assign({}, dotStyles), { animationDelay: "-0.33s" }) }),
        React.createElement("span", { className: dotClasses, style: Object.assign(Object.assign({}, dotStyles), { animationDelay: "0s" }) })));
};
//# sourceMappingURL=DotLoader.js.map
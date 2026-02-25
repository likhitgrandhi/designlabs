import cx from "classnames";
import React from "react";
export const Divider = (props) => {
    const { style, dsVersion = "1.0", className } = props;
    const dividerClasses = cx("h-0.25 my-1", dsVersion === "2.0" ? "bg-[var(--border-secondary)]" : "bg-borderSubtle", className);
    return (React.createElement("div", { className: dividerClasses, style: style, role: "separator", "aria-hidden": true }));
};
//# sourceMappingURL=Divider.js.map
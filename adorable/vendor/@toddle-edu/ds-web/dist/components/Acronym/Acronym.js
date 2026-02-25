import React from "react";
import cx from "classnames";
import { colors } from "@toddle-edu/ds-theme";
const AcronymSizeMap = {
    small: "h-8 w-8 rounded-1",
    "x-small": "h-6 w-6 rounded-0.75",
    "xx-small": "h-5 w-5 rounded-0.625",
    "xxx-small": "h-4 w-4 rounded-0.5",
};
const TwoLetterAcronymStyles = {
    small: { fontSize: "21px" },
    "x-small": { fontSize: "15.75px" },
    "xx-small": { fontSize: "13.13px" },
    "xxx-small": { fontSize: "10.5px" },
};
const ThreeLetterAcronymStyles = {
    small: { fontSize: "13px" },
    "x-small": { fontSize: "9.75px" },
    "xx-small": { fontSize: "8.13px" },
    "xxx-small": { fontSize: "6.5px" },
};
const AcronymTextLineHeightStyles = {
    small: { lineHeight: "32px" },
    "x-small": { lineHeight: "24px" },
    "xx-small": { lineHeight: "20px" },
    "xxx-small": { lineHeight: "16px" },
};
export const Acronym = (props) => {
    const { size = "small", name = "", color = colors.textDefault, background = colors.transparent, "aria-hidden": ariaHidden = true, } = props;
    const acronymLength = name === null || name === void 0 ? void 0 : name.length;
    const containerClass = cx("flex items-center justify-center", AcronymSizeMap[size]);
    const acronymFontClass = cx("font-nunito", acronymLength === 2 ? "font-extraBold" : "font-black");
    return (React.createElement("div", { "data-ds-version": "1.0", className: containerClass, style: { backgroundColor: background } },
        React.createElement("span", { className: acronymFontClass, "aria-hidden": ariaHidden, style: Object.assign(Object.assign({ color: color }, (acronymLength === 2
                ? TwoLetterAcronymStyles[size]
                : ThreeLetterAcronymStyles[size])), AcronymTextLineHeightStyles[size]) }, name)));
};
//# sourceMappingURL=Acronym.js.map
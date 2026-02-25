var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import React from "react";
import cx from "classnames";
const labelTextSizeMap = {
    large: "text-label-l",
    medium: "text-label",
    small: "text-label-s",
};
const subTextSizeMap = {
    large: "text-body",
    medium: "text-body-s",
    small: "text-body-xs",
};
const prefixSizeMap = {
    large: "x-small",
    medium: "xx-small",
    small: "xxx-small",
};
export const Label = (_a) => {
    var { label = "", subText = "", suffix, size = "medium", prefix, titleSuffix } = _a, rest = __rest(_a, ["label", "subText", "suffix", "size", "prefix", "titleSuffix"]);
    const labelTextClasses = cx("text-primary flex flex-col", labelTextSizeMap[size]);
    const subTextClasses = cx("text-secondary", subTextSizeMap[size]);
    if (label.length === 0)
        return null;
    const renderSuffix = () => {
        if (!React.isValidElement(suffix))
            return;
        const suffixElement = suffix;
        if (suffixElement.type.displayName === "IconButton")
            return React.cloneElement(suffixElement, {
                isCompact: true,
            });
        return suffixElement;
    };
    return (React.createElement("div", { "data-ds-version": "2.0", className: cx("flex gap-2 justify-between", {
            "items-center": subText.length === 0,
        }) },
        React.createElement("div", { className: "flex items-start gap-2" },
            prefix &&
                React.cloneElement(prefix, {
                    size: prefixSizeMap[size],
                    className: cx("icon-secondary flex-shrink-0", prefix.props.className),
                }),
            React.createElement("label", Object.assign({ className: labelTextClasses }, rest),
                React.createElement("div", { className: "flex gap-2 items-start" },
                    label,
                    titleSuffix &&
                        React.cloneElement(titleSuffix, {
                            size: prefixSizeMap[size],
                            className: cx("icon-secondary flex-shrink-0", titleSuffix.props.className),
                        })),
                subText.length > 0 && (React.createElement("span", { className: subTextClasses }, subText)))),
        renderSuffix()));
};
//# sourceMappingURL=Label.js.map
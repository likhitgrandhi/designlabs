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
import { EmptyStateV2 } from "../../components/EmptyState";
import { useDSContext } from "../../Utils/DSContext";
import { splitLegacyProps } from "../../Utils/commonHelpers";
function EmptyState({ title, titleStyle = {}, subtitle, subtitleStyle = {}, size = "large", illustration, primaryButton, secondaryButton, }) {
    var _a, _b;
    const containerClasses = cx("flex justify-center items-center w-full h-full", size === "horizontal-small" ? "flex-row" : "flex-col");
    const innerContainerClasses = cx("flex flex-col justify-center", size === "horizontal-small" ? "ml-10" : "text-center mt-4");
    const buttonContainerClasses = cx("flex items-center", title || subtitle
        ? size !== "horizontal-small"
            ? "mt-6 justify-center"
            : "mt-6"
        : "");
    const subtitleClasses = cx("text-subtitle-2 text-textSubtle", title ? "mt-2" : "");
    const titleClasses = cx("text-textDefault heading-5");
    const illustrationClasses = cx(size === "large" ? "w-68 h-48" : "w-51 h-36");
    const secondaryButtonClasses = cx({
        "mr-4": primaryButton,
    });
    return (React.createElement("div", { "data-ds-version": "1.0", className: containerClasses },
        illustration && (React.createElement("img", { className: illustrationClasses, src: illustration, alt: "" })),
        React.createElement("div", { className: innerContainerClasses },
            title && (React.createElement("h5", { style: titleStyle, className: titleClasses }, title)),
            subtitle && (React.createElement("span", { style: subtitleStyle, className: subtitleClasses }, subtitle)),
            (primaryButton || secondaryButton) && (React.createElement("div", { className: buttonContainerClasses },
                secondaryButton &&
                    React.cloneElement(secondaryButton, {
                        variant: (_a = secondaryButton.props.variant) !== null && _a !== void 0 ? _a : "outlined-subtle",
                        size: size === "large" ? "large" : "medium",
                        className: secondaryButtonClasses,
                    }),
                primaryButton &&
                    React.cloneElement(primaryButton, {
                        variant: (_b = primaryButton.props.variant) !== null && _b !== void 0 ? _b : "destructive",
                        size: size === "large" ? "large" : "medium",
                    }))))));
}
const EmptyStateSelector = (props) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0")
        return React.createElement(EmptyStateV2, Object.assign({}, propsWithoutLegacy));
    return (React.createElement(EmptyState, Object.assign({}, propsWithoutLegacy, legacyProps)));
};
export { EmptyStateSelector as EmptyState };
//# sourceMappingURL=EmptyState.js.map
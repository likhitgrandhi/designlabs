import React from "react";
import cx from "classnames";
export function EmptyStateV2({ title, titleStyle = {}, subtitle, subtitleStyle = {}, illustration, primaryButton, secondaryButton, }) {
    var _a, _b, _c;
    const containerClasses = cx("flex justify-center items-center w-full h-full flex-col gap-4");
    const innerContainerClasses = cx("flex flex-col justify-center text-center");
    const buttonContainerClasses = cx("flex items-center justify-center");
    const illustrationClasses = cx("w-51 h-36");
    //Added my-0, because in web-app text-label-l adds extra unexpected margin
    const titleClasses = cx("my-0 text-primary text-label");
    const subtitleClasses = cx("text-body text-secondary");
    const secondaryButtonClasses = cx({
        "mr-2": primaryButton,
    });
    return (React.createElement("div", { "data-ds-version": "2.0", className: containerClasses },
        illustration && (React.createElement("img", { className: illustrationClasses, src: illustration, alt: "" })),
        React.createElement("div", { className: innerContainerClasses },
            title && (React.createElement("h5", { style: titleStyle, className: titleClasses }, title)),
            subtitle && (React.createElement("span", { style: subtitleStyle, className: subtitleClasses }, subtitle))),
        (primaryButton || secondaryButton) && (React.createElement("div", { className: buttonContainerClasses },
            secondaryButton &&
                React.cloneElement(secondaryButton, {
                    dsVersion: "2.0",
                    type: (_a = secondaryButton.props.type) !== null && _a !== void 0 ? _a : "outlined",
                    variant: (_b = secondaryButton.props.variant) !== null && _b !== void 0 ? _b : "neutral",
                    size: "medium",
                    className: secondaryButtonClasses,
                }),
            primaryButton &&
                React.cloneElement(primaryButton, {
                    dsVersion: "2.0",
                    variant: (_c = primaryButton.props.variant) !== null && _c !== void 0 ? _c : "destructive",
                    size: "medium",
                })))));
}
//# sourceMappingURL=EmptyState.js.map
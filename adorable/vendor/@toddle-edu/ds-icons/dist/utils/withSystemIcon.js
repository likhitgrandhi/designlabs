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
import * as React from "react";
import { getSystemIconClasses } from "./helpers";
import cx from "classnames";
const { Component } = React;
// const { forwardRef } = React;
function withSystemIcon(WrappedComponent, componentName, BoldIconsModule, ExtraBoldIconsModule) {
    var _a;
    const componentNameWithoutSvgPrefix = componentName === null || componentName === void 0 ? void 0 : componentName.slice(3);
    const componentNameWithBoldSuffix = `${componentNameWithoutSvgPrefix}Bold`;
    const componentNameWithExtraBoldSuffix = `${componentNameWithoutSvgPrefix}ExtraBold`;
    // check if the module has the bold variant of the component
    const moduleHasBoldComponent = BoldIconsModule === null || BoldIconsModule === void 0 ? void 0 : BoldIconsModule.hasOwnProperty(componentNameWithBoldSuffix);
    const moduleHasExtraBoldComponent = ExtraBoldIconsModule === null || ExtraBoldIconsModule === void 0 ? void 0 : ExtraBoldIconsModule.hasOwnProperty(componentNameWithExtraBoldSuffix);
    const WrappedComponentBoldVariant = moduleHasBoldComponent
        ? BoldIconsModule[componentNameWithBoldSuffix]
        : null;
    const WrappedComponentExtraBoldVariant = moduleHasExtraBoldComponent
        ? ExtraBoldIconsModule[componentNameWithExtraBoldSuffix]
        : null;
    return _a = class WithSystemIcon extends Component {
            render() {
                const _a = this.props, { size = "xx-small", variant = "default", className = "", disabled = false, theme = "light", iconWeight = "normal", overrideVariantStyles = false } = _a, rest = __rest(_a, ["size", "variant", "className", "disabled", "theme", "iconWeight", "overrideVariantStyles"]);
                const classes = cx("fill-current", getSystemIconClasses({
                    disabled,
                    size,
                    variant,
                    theme,
                    overrideVariantStyles,
                }), className);
                if (moduleHasBoldComponent &&
                    iconWeight === "bold" &&
                    !!WrappedComponentBoldVariant) {
                    return (React.createElement(WrappedComponentBoldVariant, Object.assign({ className: classes, "aria-hidden": true }, rest)));
                }
                if (moduleHasExtraBoldComponent &&
                    iconWeight === "extra-bold" &&
                    !!WrappedComponentExtraBoldVariant) {
                    return (React.createElement(WrappedComponentExtraBoldVariant, Object.assign({ className: classes, "aria-hidden": true }, rest)));
                }
                return (React.createElement(WrappedComponent, Object.assign({ className: classes, "aria-hidden": true }, rest)));
            }
        },
        _a.displayName = `WithSystemIcon(${getDisplayName(WrappedComponent)})`,
        _a;
}
function getDisplayName(WrappedComponent) {
    return WrappedComponent.displayName || WrappedComponent.name || "Component";
}
export default withSystemIcon;
//# sourceMappingURL=withSystemIcon.js.map
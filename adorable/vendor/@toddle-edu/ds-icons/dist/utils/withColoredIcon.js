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
import { getColoredIconClasses } from "./helpers";
import cx from "classnames";
const { Component } = React;
function withColoredIcon(WrappedComponent) {
    var _a;
    return _a = class WithColoredIcon extends Component {
            render() {
                const _a = this.props, { size = "small", className = "" } = _a, rest = __rest(_a, ["size", "className"]);
                const classes = cx(getColoredIconClasses({ size }), className);
                return (React.createElement(WrappedComponent, Object.assign({ className: classes, "aria-hidden": true }, rest)));
            }
        },
        _a.displayName = `WithColoredIcon(${getDisplayName(WrappedComponent)})`,
        _a;
}
function getDisplayName(WrappedComponent) {
    return WrappedComponent.displayName || WrappedComponent.name || "Component";
}
export default withColoredIcon;
//# sourceMappingURL=withColoredIcon.js.map
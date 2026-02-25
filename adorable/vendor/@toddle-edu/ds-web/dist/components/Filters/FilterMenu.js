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
import { FilterMenuInline } from "./FilterMenuInline/FilterMenuInline";
import { FilterCascadingMenu } from "./FilterCascadingMenu";
export const FilterMenu = (props) => {
    const { variant = "inline", isConfirmation } = props, rest = __rest(props, ["variant", "isConfirmation"]);
    switch (variant) {
        case "inline":
            return React.createElement(FilterMenuInline, Object.assign({}, rest, { isConfirmation: isConfirmation }));
        case "cascading":
            return React.createElement(FilterCascadingMenu, Object.assign({}, rest));
        default:
            return null;
    }
};
//# sourceMappingURL=FilterMenu.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PopoverPortal = void 0;
var react_1 = require("react");
var react_dom_1 = require("react-dom");
var PopoverPortal = function (_a) {
    var container = _a.container, element = _a.element, scoutElement = _a.scoutElement, children = _a.children;
    react_1.useLayoutEffect(function () {
        container.appendChild(element);
        /**
         * Scout element: A hidden zero-size div that tracks coordinate system changes.
         * When viewport shifts (e.g., iPad keyboard opens), the scout's position changes proportionally.
         * By subtracting scout coordinates from calculated positions, we normalize positioning
         * to work correctly regardless of viewport shifts, fixing misalignment issues.
         */
        container.appendChild(scoutElement);
        return function () {
            container.removeChild(element);
            container.removeChild(scoutElement);
        };
    }, [container, element, scoutElement]);
    return react_dom_1.createPortal(children, element);
};
exports.PopoverPortal = PopoverPortal;
//# sourceMappingURL=PopoverPortal.js.map
import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSaOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M19 64.938c-1.063-.938-2-1.188-2.813-1.188-2.125 0-3.687 1.688-3.687 3.688 0 .937.375 2.124 1.75 3.25 3 2.624 7.563 3.937 12.125 3.937C35.063 74.625 42.5 70 42.5 60.5c0-8.688-7.25-11.188-12.938-12.938-5-1.562-8.437-2.75-8.437-6.812 0-4.313 4.188-6.063 7.813-6.063 1.687 0 3.687.5 5.937 2.063 1.313.938 1.938 1 2.625 1 2 0 3.438-1.563 3.438-3.438 0-1.062-.376-2.187-1.938-3.312-2.5-1.875-6.188-2.875-9.75-2.875-7.938 0-16.125 4-16.125 13 0 8.25 5.813 10.875 11.188 12.563 5.562 1.75 10.187 3.062 10.187 7.687 0 4.75-4.313 6.563-8 6.563-2.625 0-5.313-1.063-7.5-3zM80.826 71c1.063 2.563 2.688 3.063 4 3.063 2.125 0 4.063-1.5 4.063-4.063 0-.5-.063-1.25-.5-2.25L72.576 32.437c-1.5-3.312-3.437-3.75-4.937-3.75-1.5 0-3.375.438-4.875 3.75L46.826 67.876c-.437 1-.562 1.688-.562 2.313 0 2.437 1.812 3.874 3.937 3.874 1.313 0 2.938-.5 3.938-3l3.187-7.687H77.64L80.826 71zm-13.25-32.125l7.313 17.75h-14.75l7.437-17.75z" })));
});
const MemoForwardRef = React.memo(SvgSaOutlined);
MemoForwardRef.displayName = "Sa";
export default withSystemIcon(MemoForwardRef, "SvgSaOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SaOutlined.js.map
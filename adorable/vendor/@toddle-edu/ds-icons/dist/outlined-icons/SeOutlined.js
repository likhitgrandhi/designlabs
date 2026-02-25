import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSeOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M22.125 64.938c-1.063-.938-2-1.188-2.813-1.188-2.125 0-3.687 1.688-3.687 3.688 0 .937.375 2.124 1.75 3.25 3 2.624 7.563 3.937 12.125 3.937 8.688 0 16.125-4.625 16.125-14.125 0-8.688-7.25-11.188-12.938-12.938-5-1.562-8.437-2.75-8.437-6.812 0-4.313 4.188-6.063 7.813-6.063 1.687 0 3.687.5 5.937 2.063 1.313.938 1.938 1 2.625 1 2 0 3.438-1.563 3.438-3.438 0-1.062-.376-2.187-1.938-3.312-2.5-1.875-6.188-2.875-9.75-2.875-7.938 0-16.125 4-16.125 13 0 8.25 5.813 10.875 11.188 12.563 5.562 1.75 10.187 3.062 10.187 7.687 0 4.75-4.313 6.563-8 6.563-2.625 0-5.313-1.063-7.5-3zM78.514 54c3.312 0 3.75-2.313 3.75-3.313s-.438-3.312-3.75-3.312H61.389v-11.25h18.125c3.375 0 3.875-2.375 3.875-3.438 0-1.062-.5-3.437-3.875-3.437H58.2c-3.187 0-4.687 1.5-4.687 4.688v34.874c0 3.188 1.5 4.688 4.687 4.688h22.5c3.313 0 3.813-2.375 3.813-3.5s-.5-3.5-3.813-3.5H61.39V54h17.125z" })));
});
const MemoForwardRef = React.memo(SvgSeOutlined);
MemoForwardRef.displayName = "Se";
export default withSystemIcon(MemoForwardRef, "SvgSeOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SeOutlined.js.map
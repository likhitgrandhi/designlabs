import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgFilterThreeLinesOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M37.5 46.875a3.125 3.125 0 100 6.25h25a3.125 3.125 0 100-6.25h-25zM31.25 34.375c0-1.726 1.4-3.125 3.125-3.125h31.25a3.125 3.125 0 110 6.25h-31.25a3.125 3.125 0 01-3.125-3.125zM43.75 62.5a3.125 3.125 0 100 6.25h12.5a3.125 3.125 0 100-6.25h-12.5z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 50c0 24.162 19.587 43.75 43.75 43.75 24.162 0 43.75-19.588 43.75-43.75C93.75 25.837 74.162 6.25 50 6.25 25.837 6.25 6.25 25.837 6.25 50zM50 87.5c-20.71 0-37.5-16.79-37.5-37.5S29.29 12.5 50 12.5 87.5 29.29 87.5 50 70.71 87.5 50 87.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgFilterThreeLinesOutlined);
MemoForwardRef.displayName = "FilterThreeLines";
export default withSystemIcon(MemoForwardRef, "SvgFilterThreeLinesOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=FilterThreeLinesOutlined.js.map
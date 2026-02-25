import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPortfolioOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M59.375 43.75c0 1.726-1.4 3.125-3.125 3.125h-12.5a3.125 3.125 0 110-6.25h12.5c1.726 0 3.125 1.4 3.125 3.125z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M37.5 9.375a9.375 9.375 0 00-9.375 9.375v3.125h-6.25c-8.63 0-15.625 6.996-15.625 15.625V75c0 8.63 6.996 15.625 15.625 15.625h56.25c8.63 0 15.625-6.996 15.625-15.625V37.5c0-8.63-6.996-15.625-15.625-15.625h-6.25V18.75A9.375 9.375 0 0062.5 9.375h-25zm28.125 12.5V18.75c0-1.726-1.4-3.125-3.125-3.125h-25a3.125 3.125 0 00-3.125 3.125v3.125h31.25zm-43.75 6.25A9.375 9.375 0 0012.5 37.5v6.25a9.375 9.375 0 009.375 9.375h56.25A9.375 9.375 0 0087.5 43.75V37.5a9.375 9.375 0 00-9.375-9.375h-56.25zM12.5 56.251a15.555 15.555 0 009.375 3.124h56.25c3.517 0 6.764-1.162 9.375-3.124V75a9.375 9.375 0 01-9.375 9.375h-56.25A9.375 9.375 0 0112.5 75V56.251z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPortfolioOutlined);
MemoForwardRef.displayName = "Portfolio";
export default withSystemIcon(MemoForwardRef, "SvgPortfolioOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PortfolioOutlined.js.map
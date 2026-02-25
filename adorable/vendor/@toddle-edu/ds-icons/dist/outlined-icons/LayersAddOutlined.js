import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgLayersAddOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M3.135 21.496a1.001 1.001 0 011.369-.36L16 27.84l1.496-.872a1.001 1.001 0 011.008 1.728l-2 1.167a1.001 1.001 0 01-1.008 0l-12-7a1.001 1.001 0 01-.36-1.368zM26 22a1 1 0 011 1v2h2a1 1 0 010 2h-2v2a1 1 0 11-2 0v-2h-2a1 1 0 010-2h2v-2a1 1 0 011-1zM27.496 15.135a1.001 1.001 0 011.008 1.729l-12 7a1.001 1.001 0 01-1.008 0l-12-7a1.001 1.001 0 011.007-1.729L16 21.841l11.496-6.706z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M15.616 2.076c.286-.12.615-.1.887.06l12 7a1.001 1.001 0 010 1.728l-12 7a1.001 1.001 0 01-1.007 0l-12-7a1.002 1.002 0 010-1.729l12-7 .12-.06zM5.985 10L16 15.84 26.013 10 16 4.158 5.985 10z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgLayersAddOutlined);
MemoForwardRef.displayName = "LayersAdd";
export default withSystemIcon(MemoForwardRef, "SvgLayersAddOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=LayersAddOutlined.js.map
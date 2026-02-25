import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDanceOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M16.5 5.18a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0zm2 0a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0z" }),
        React.createElement("path", { d: "M22.52 3.683a2.76 2.76 0 114.06 3.74l-4.852 5.222 2.633 4.7a2 2 0 01-1.3 2.927l-10.027 2.29c-1.553.354-2.878-1.161-2.318-2.653l1.84-4.91h-4.84a2.717 2.717 0 010-5.433h6.97a1 1 0 00.306-.049l2.863-.922c.166-.054.315-.15.432-.278l4.233-4.634zM7 12.283c0 .396.32.717.717.717h5.561a1.5 1.5 0 011.405 2.026l-2.094 5.585 10.028-2.289-2.811-5.015a1.5 1.5 0 01.209-1.754l5.098-5.492a.758.758 0 10-1.116-1.028l-4.233 4.634a3.001 3.001 0 01-1.295.83l-2.863.925a3.001 3.001 0 01-.92.144h-6.97a.717.717 0 00-.716.717z" }),
        React.createElement("path", { d: "M20.456 19.145a1 1 0 011.288.585l2.302 6.137a2.595 2.595 0 01-4.83 1.903l-2.64-6.387a1 1 0 011.848-.765l2.641 6.388a.595.595 0 001.108-.437l-2.302-6.136a1 1 0 01.585-1.288z" }),
        React.createElement("path", { d: "M16.106 21.03a1 1 0 111.543 1.27l-3.375 4.097a.63.63 0 00.957.816l2.33-2.642a1.001 1.001 0 011.5 1.323l-2.33 2.642a2.629 2.629 0 01-4-3.411l3.375-4.096z" })));
});
const MemoForwardRef = React.memo(SvgDanceOutlined);
MemoForwardRef.displayName = "Dance";
export default withSystemIcon(MemoForwardRef, "SvgDanceOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DanceOutlined.js.map
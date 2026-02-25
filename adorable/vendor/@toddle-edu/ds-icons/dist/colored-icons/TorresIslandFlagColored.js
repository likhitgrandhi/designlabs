import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgTorresIslandFlagColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#008604", stroke: "#008604", strokeWidth: 2, d: "M3 14.5v-9a.5.5 0 01.5-.5h25a.5.5 0 01.5.5v9a.5.5 0 01-.5.5h-25a.5.5 0 01-.5-.5zM3 26.5v-9a.5.5 0 01.5-.5h25a.5.5 0 01.5.5v9a.5.5 0 01-.5.5h-25a.5.5 0 01-.5-.5z" }),
        React.createElement("path", { stroke: "#000", strokeWidth: 2, d: "M2 9h28M2 23h28" }),
        React.createElement("path", { fill: "#0033FD", d: "M2 10h28v12H2z" }),
        React.createElement("path", { fill: "#fff", d: "M16.481 15.996l-.42-1.326-.42 1.326-1.39-.01 1.13.808-.44 1.32 1.12-.826 1.119.826-.44-1.32 1.132-.809-1.39.011z" }),
        React.createElement("path", { fill: "#fff", d: "M16.607 11l.004.011L16 13.074 15.393 11c-6.543 1.4-3.587 7.082-2.803 8.57L11 20.855l2.815-.982v-3.71a2.183 2.183 0 114.367 0l.004 3.71 2.814.982-1.589-1.285c.783-1.488 3.74-7.17-2.804-8.57z" })));
});
const MemoForwardRef = React.memo(SvgTorresIslandFlagColored);
MemoForwardRef.displayName = "TorresIslandFlag";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=TorresIslandFlagColored.js.map
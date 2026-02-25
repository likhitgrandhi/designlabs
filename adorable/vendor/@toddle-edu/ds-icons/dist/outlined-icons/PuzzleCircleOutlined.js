import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPuzzleCircleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M27 12.059a3.797 3.797 0 013.133 3.737v.408A3.795 3.795 0 0127 19.94v4.131A2.93 2.93 0 0124.07 27h-4.103a4 4 0 01-7.934 0H7.929A2.929 2.929 0 015 24.071V19.95a4 4 0 010-7.9V7.93A2.93 2.93 0 017.93 5h4.122a4 4 0 017.896 0h4.123A2.93 2.93 0 0127 7.93v4.129zm-13-6.23C14 6.476 13.476 7 12.83 7h-4.9A.93.93 0 007 7.93v4.838C7 13.448 6.448 14 5.767 14h-.134a2 2 0 000 4h.134C6.447 18 7 18.552 7 19.232v4.84c0 .512.416.928.93.928h4.617c.802 0 1.453.65 1.454 1.452v.048a2 2 0 104 0v-.048c0-.802.65-1.452 1.452-1.452h4.618a.93.93 0 00.93-.929v-4.734c0-.738.598-1.337 1.336-1.337l.184-.009a1.797 1.797 0 001.612-1.787v-.408c0-.992-.804-1.796-1.796-1.796A1.337 1.337 0 0125 12.663V7.93a.93.93 0 00-.93-.93h-4.899a1.17 1.17 0 01-1.17-1.17v-.187a2 2 0 00-4 0v.186z" }),
        React.createElement("path", { d: "M18 16a2 2 0 10-2 2v2a4 4 0 110-8 4 4 0 010 8v-2a2 2 0 002-2z" })));
});
const MemoForwardRef = React.memo(SvgPuzzleCircleOutlined);
MemoForwardRef.displayName = "PuzzleCircle";
export default withSystemIcon(MemoForwardRef, "SvgPuzzleCircleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PuzzleCircleOutlined.js.map
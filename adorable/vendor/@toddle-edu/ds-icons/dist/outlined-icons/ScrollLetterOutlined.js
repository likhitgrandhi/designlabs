import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgScrollLetterOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M17 13a1 1 0 110 2h-4a1 1 0 110-2h4z" }),
        React.createElement("path", { d: "M2 5.901A2.901 2.901 0 014.901 3H22a5 5 0 015 5v15a1 1 0 11-2 0V8a3 3 0 00-3-3H4.901A.901.901 0 004 5.901c0 .51.433.925.951.9a1 1 0 01.098 1.998A2.906 2.906 0 012 5.9z" }),
        React.createElement("path", { d: "M7.272 25V7.272A2.272 2.272 0 005 5a1 1 0 010-2 4.272 4.272 0 014.272 4.272V25a3 3 0 003 3H26a2 2 0 100-4H12a1 1 0 110-2h14a4 4 0 010 8H12.273a5 5 0 01-5-5z" }),
        React.createElement("path", { d: "M19 9a1 1 0 110 2h-6a1 1 0 110-2h6zM19 17a1 1 0 110 2h-6a1 1 0 110-2h6zM12 22a3.951 3.951 0 013.898 3.302l.006.04c.073.436.073.88 0 1.315l-.006.041A3.951 3.951 0 0112 30v-2c.954 0 1.768-.69 1.925-1.63l.007-.04c.036-.219.036-.441 0-.66l-.007-.04A1.952 1.952 0 0012 24a1 1 0 110-2z" })));
});
const MemoForwardRef = React.memo(SvgScrollLetterOutlined);
MemoForwardRef.displayName = "ScrollLetter";
export default withSystemIcon(MemoForwardRef, "SvgScrollLetterOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ScrollLetterOutlined.js.map